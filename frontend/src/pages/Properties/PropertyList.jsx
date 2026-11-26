import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { apiRequest } from '../../services/api'
import { useTranslation } from '../../translations/usetranslation'

import './PropertyList.css'

function PropertyList() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    async function loadProperties() {
      try {
        setLoading(true)
        setError('')

        const data = await apiRequest('/properties/')

        setProperties(data)
      } catch (err) {
        setError(
          err.message ||
            t('properties.list.errors.loadProperties')
        )
      } finally {
        setLoading(false)
      }
    }

    loadProperties()
  }, [])

  async function handleDelete(event, property) {
    event.stopPropagation()

    const confirmed = window.confirm(
      t('properties.list.confirmDelete', {
        id: property.id,
      })
    )

    if (!confirmed) {
      return
    }

    try {
      setDeletingId(property.id)
      setError('')

      await apiRequest(`/properties/${property.id}/`, {
        method: 'DELETE',
      })

      setProperties((currentProperties) =>
        currentProperties.filter(
          (currentProperty) =>
            currentProperty.id !== property.id
        )
      )
    } catch (err) {
      setError(
        err.message ||
          t('properties.list.errors.deleteProperty')
      )
    } finally {
      setDeletingId(null)
    }
  }

  function getStatusLabel(status) {
    return t(`properties.list.status.${status}`)
  }

  function getPropertyTypeLabel(propertyType) {
    return t(
      `properties.list.propertyTypes.${propertyType}`
    )
  }

  return (
    <div className="properties-page">

      <div className="page-heading page-heading-row">

        <div>
          <h2>
            {t('properties.list.title')}
          </h2>

          <p>
            {t('properties.list.description')}
          </p>
        </div>

        <Link
          to="/properties/create"
          className="primary-button"
        >
          {t('properties.list.addProperty')}
        </Link>

      </div>

      {error && (
        <div className="property-list-error">
          {error}
        </div>
      )}

      <div className="properties-table-wrapper">

        <table className="properties-table">

          <thead>
            <tr>
              <th>
                {t('properties.list.id')}
              </th>

              <th>
                {t('properties.list.propertyType')}
              </th>

              <th>
                {t('properties.list.governorate')}
              </th>

              <th>
                {t('properties.list.location')}
              </th>

              <th>
                {t('properties.list.area')}
              </th>

              <th>
                {t('properties.list.askingPrice')}
              </th>

              <th>
                {t('properties.list.statusLabel')}
              </th>

              <th>
                {t('properties.list.created')}
              </th>

              <th>
                {t('properties.list.actions')}
              </th>
            </tr>
          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td colSpan="9">
                  <div className="table-empty-state">
                    {t('properties.list.loading')}
                  </div>
                </td>
              </tr>

            ) : properties.length === 0 ? (

              <tr>
                <td colSpan="9">
                  <div className="table-empty-state">
                    {t('properties.list.empty')}
                  </div>
                </td>
              </tr>

            ) : (

              properties.map((property) => (
                <tr
                  key={property.id}
                  onClick={() =>
                    navigate(`/properties/${property.id}`)
                  }
                  className="property-row"
                >

                  <td>
                    #{property.id}
                  </td>

                  <td>
                    {getPropertyTypeLabel(
                      property.property_type
                    )}
                  </td>

                  <td>
                    {property.governorate}
                  </td>

                  <td>
                    {property.location}
                  </td>

                  <td>
                    {property.area}{' '}
                    {t(
                      'properties.list.units.squareMeter'
                    )}
                  </td>

                  <td>
                    {Number(
                      property.asking_price
                    ).toLocaleString('en-US')}{' '}
                    {t(
                      'properties.list.units.egp'
                    )}
                  </td>

                  <td
                    className={`status-${property.status}`}
                  >
                    {getStatusLabel(
                      property.status
                    )}
                  </td>

                  <td>
                    {new Date(
                      property.created_at
                    ).toLocaleDateString()}
                  </td>

                  <td>

                    <div className="property-actions">

                      <Link
                        to={`/properties/${property.id}/edit`}
                        className="table-action"
                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >
                        {t('properties.list.edit')}
                      </Link>

                      <button
                        type="button"
                        className="table-action delete-action"
                        onClick={(event) =>
                          handleDelete(
                            event,
                            property
                          )
                        }
                        disabled={
                          deletingId === property.id
                        }
                      >
                        {deletingId === property.id
                          ? t(
                              'properties.list.deleting'
                            )
                          : t(
                              'properties.list.delete'
                            )}
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default PropertyList