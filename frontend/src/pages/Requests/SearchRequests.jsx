import { useEffect, useState } from 'react'

import { apiRequest } from '../../services/api'
import { useTranslation } from '../../translations/usetranslation'

import SearchRequestDetails from './SearchRequestDetails'
import './SearchRequests.css'

function SearchRequests() {
  const { t } = useTranslation()

  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedRequest, setSelectedRequest] = useState(null)

  useEffect(() => {
    async function loadRequests() {
      try {
        setLoading(true)
        setError('')

        const data = await apiRequest('/requests/search/')
        setRequests(data)
      } catch (err) {
        setError(
          err.message ||
            t('request.searchRequests.error')
        )
      } finally {
        setLoading(false)
      }
    }

    loadRequests()
  }, [])

  function getStatusLabel(status) {
    return t(`request.searchRequests.status.${status}`)
  }

  return (
    <div className="search-requests-page">

      {loading ? (
        <div className="search-requests-loading">
          {t('request.searchRequests.loading')}
        </div>
      ) : error ? (
        <div className="search-requests-error">
          {error}
        </div>
      ) : (
        <>
          {/* Header */}

          <div className="search-requests-header">

            <div>
              <span>
                {t('request.searchRequests.titleLabel')}
              </span>

              <h1>
                {t('request.searchRequests.title')}
              </h1>

              <p>
                {t('request.searchRequests.description')}
              </p>
            </div>


            <div className="search-requests-count">

              <strong>
                {requests.length}
              </strong>

              <span>
                {t('request.searchRequests.totalRequests')}
              </span>

            </div>

          </div>


          {/* Requests */}

          {requests.length === 0 ? (

            <div className="search-requests-empty">

              <h2>
                {t('request.searchRequests.emptyTitle')}
              </h2>

              <p>
                {t(
                  'request.searchRequests.emptyDescription'
                )}
              </p>

            </div>

          ) : (

            <div className="search-requests-list">

              {requests.map((request) => (

                <div
                  key={request.id}
                  className="search-request-card"
                >

                  {/* Card Header */}

                  <div className="search-request-card-header">

                    <div>

                      <span className="search-request-number">
                        {t(
                          'request.searchRequests.requestNumber'
                        )}{' '}
                        #{request.id}
                      </span>

                      <h2>
                        {request.client_name}
                      </h2>

                    </div>


                    <span
                      className={`search-request-status search-request-status-${request.status}`}
                    >
                      {getStatusLabel(request.status)}
                    </span>

                  </div>


                  {/* Card Body */}

                  <div className="search-request-card-body">

                    <div className="search-request-info">

                      <span>
                        {t(
                          'request.searchRequests.propertyType'
                        )}
                      </span>

                      <strong>
                        {request.property_type}
                      </strong>

                    </div>


                    <div className="search-request-info">
                      <span>
                        {t(
                          'request.searchRequests.desiredArea'
                        )}
                      </span>

                      <strong>
                        {request.desired_area}
                      </strong>

                    </div>


                    <div className="search-request-info">

                      <span>
                        {t(
                          'request.searchRequests.budget'
                        )}
                      </span>

                      <strong>
                        {request.budget
                          ? `${Number(
                              request.budget
                            ).toLocaleString('en-US')} ${t(
                              'request.searchRequests.units.egp'
                            )}`
                          : '—'}
                      </strong>

                    </div>


                    <div className="search-request-info">

                      <span>
                        {t(
                          'request.searchRequests.currentArea'
                        )}
                      </span>

                      <strong>
                        {request.current_area}
                      </strong>

                    </div>

                  </div>


                  {/* Card Footer */}

                  <div className="search-request-card-footer">

                    <div className="search-request-assigned">

                      <span>
                        {t(
                          'request.searchRequests.assignedTo'
                        )}
                      </span>

                      <strong>
                        {request.assigned_to?.username ||
                          t(
                            'request.searchRequests.notAssigned'
                          )}
                      </strong>

                    </div>


                    <button
                      type="button"
                      className="search-request-details"
                      onClick={() =>
                        setSelectedRequest(request)
                      }
                    >
                      {t(
                        'request.searchRequests.viewDetails'
                      )}
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}


          {/* Details Modal */}

          {selectedRequest && (
            <SearchRequestDetails
              request={selectedRequest}
              onClose={() =>
                setSelectedRequest(null)
              }
            />
          )}

        </>
      )}

    </div>
  )
}

export default SearchRequests