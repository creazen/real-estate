import { useEffect, useState } from 'react'

import { apiRequest } from '../../services/api'
import { useTranslation } from '../../translations/usetranslation'

import RequestDetails from './RequestDetails'

import './SaleRequests.css'

function SaleRequests() {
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

        const data = await apiRequest('/requests/sale/')

        setRequests(data)
      } catch (err) {
        setError(
          err.message ||
            t('request.saleRequests.error')
        )
      } finally {
        setLoading(false)
      }
    }

    loadRequests()
  }, [])

  function getStatusLabel(status) {
    return t(`request.saleRequests.status.${status}`)
  }

  return (
    <div className="sale-requests-page">

      {loading ? (

        <div className="sale-requests-loading">
          {t('request.saleRequests.loading')}
        </div>

      ) : error ? (

        <div className="sale-requests-error">
          {error}
        </div>

      ) : (

        <>
          <div className="sale-requests-header">

            <div>
              <span>
                {t('request.saleRequests.titleLabel')}
              </span>

              <h1>
                {t('request.saleRequests.title')}
              </h1>

              <p>
                {t('request.saleRequests.description')}
              </p>
            </div>

            <div className="sale-requests-count">

              <strong>
                {requests.length}
              </strong>

              <span>
                {t('request.saleRequests.totalRequests')}
              </span>

            </div>

          </div>


          {requests.length === 0 ? (

            <div className="sale-requests-empty">

              <h2>
                {t('request.saleRequests.emptyTitle')}
              </h2>

              <p>
                {t(
                  'request.saleRequests.emptyDescription'
                )}
              </p>

            </div>

          ) : (

            <div className="sale-requests-list">

              {requests.map((request) => (

                <div
                  key={request.id}
                  className="sale-request-card"
                >

                  <div className="sale-request-card-header">

                    <div>

                      <span className="sale-request-number">
                        {t(
                          'request.saleRequests.requestNumber'
                        )}{' '}
                        #{request.id}
                      </span>

                      <h2>
                        {request.client_name}
                      </h2>

                    </div>


                    <span
                      className={`sale-request-status sale-request-status-${request.status}`}
                    >
                      {getStatusLabel(request.status)}
                    </span>

                  </div>


                  <div className="sale-request-card-body">

                    <div className="sale-request-info">

                      <span>
                        {t('request.saleRequests.phone')}
                      </span>

                      <strong>
                        {request.phone}
                      </strong>

                    </div>


                    <div className="sale-request-info">

                      <span>
                        {t('request.saleRequests.age')}
                      </span>

                      <strong>
                        {request.client_age}
                      </strong>

                    </div>


                    <div className="sale-request-info">
                      <span>
                        {t(
                          'request.saleRequests.currentArea'
                        )}
                      </span>

                      <strong>
                        {request.current_area}
                      </strong>

                    </div>


                    <div className="sale-request-info">

                      <span>
                        {t('request.saleRequests.property')}
                      </span>

                      <strong>
                        {request.property?.location ||
                          t(
                            'request.saleRequests.defaultProperty'
                          )}
                      </strong>

                    </div>

                  </div>


                  <div className="sale-request-card-footer">

                    <div className="sale-request-assigned">

                      <span>
                        {t(
                          'request.saleRequests.assignedTo'
                        )}
                      </span>

                      <strong>
                        {request.assigned_to?.username ||
                          t(
                            'request.saleRequests.notAssigned'
                          )}
                      </strong>

                    </div>


                    <button
                      type="button"
                      className="sale-request-details"
                      onClick={() =>
                        setSelectedRequest(request)
                      }
                    >
                      {t(
                        'request.saleRequests.viewDetails'
                      )}
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}


          {selectedRequest && (

            <RequestDetails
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

export default SaleRequests