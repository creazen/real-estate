import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { apiRequest } from '../../services/api'
import { useTranslation } from '../../translations/usetranslation'

import PropertyImageSlider from '../../components/property/PropertyImageSlider'

import './PropertyDetails.css'

function PropertyDetails() {
  const { id } = useParams()

  const { t } = useTranslation()

  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProperty() {
      try {
        setLoading(true)
        setError('')

        const data = await apiRequest(`/properties/${id}/`)

        setProperty(data)
      } catch (err) {
        setError(
          err.message ||
            t('properties.details.errors.loadProperty')
        )
      } finally {
        setLoading(false)
      }
    }

    loadProperty()
  }, [id])

  function getStatusLabel(status) {
    return t(
      `properties.details.status.${status}`,
    )
  }

  function getPropertyTypeLabel(propertyType) {
    return t(
      `properties.details.propertyTypes.${propertyType}`,
    )
  }

  if (loading) {
    return (
      <div className="property-details-page">

        <div className="property-details-card">

          <div className="details-loading">
            {t('properties.details.loading')}
          </div>

        </div>

      </div>
    )
  }

  if (error) {
    return (
      <div className="property-details-page">

        <div className="property-details-error">
          {error}
        </div>

        <Link
          to="/properties"
          className="secondary-button"
        >
          {t('properties.details.backToProperties')}
        </Link>

      </div>
    )
  }

  if (!property) {
    return null
  }

  return (
    <div className="property-details-page">

      <div className="page-heading page-heading-row">

        <div>

          <h2>
            {t('properties.details.title')}
          </h2>

          <p>
            {t('properties.details.description')}
          </p>

        </div>

        <div className="page-actions">

          <Link
            to={`/properties/${property.id}/edit`}
            className="primary-button"
          >
            {t('properties.details.editProperty')}
          </Link>

          <Link
            to="/properties"
            className="secondary-button"
          >
            {t('properties.details.back')}
          </Link>

        </div>

      </div>

      <div className="property-details-card">

        {/* Property Information */}

        <div className="details-section">

          <div className="details-section-heading">

            <div>

              <h3>
                {t(
                  'properties.details.propertyInformation'
                )}
              </h3>

              <p>
                {t(
                  'properties.details.propertyInformationDescription'
                )}
              </p>

            </div>

            <span
              className={`property-status status-${property.status}`}
            >
              {getStatusLabel(property.status)}
            </span>

          </div>

          <div className="details-grid">

            <div className="detail-item">

              <span>
                {t('properties.details.propertyId')}
              </span>

              <strong>
                #{property.id}
              </strong>

            </div>

            <div className="detail-item">

              <span>
                {t('properties.details.propertyType')}
              </span>

              <strong>
                {getPropertyTypeLabel(
                  property.property_type
                )}
              </strong>

            </div>

            <div className="detail-item">

              <span>
                {t('properties.details.governorate')}
              </span>

              <strong>
                {property.governorate}
              </strong>
            </div>

            <div className="detail-item">

              <span>
                {t('properties.details.location')}
              </span>

              <strong>
                {property.location}
              </strong>

            </div>

            <div className="detail-item">

              <span>
                {t('properties.details.area')}
              </span>

              <strong>
                {property.area}{' '}
                {t(
                  'properties.details.units.squareMeter'
                )}
              </strong>

            </div>

            <div className="detail-item">

              <span>
                {t('properties.details.askingPrice')}
              </span>

              <strong>
                {Number(
                  property.asking_price
                ).toLocaleString('en-US')}{' '}
                {t(
                  'properties.details.units.egp'
                )}
              </strong>

            </div>

            <div className="detail-item">

              <span>
                {t('properties.details.created')}
              </span>

              <strong>
                {new Date(
                  property.created_at
                ).toLocaleDateString()}
              </strong>

            </div>

            <div className="detail-item">

              <span>
                {t('properties.details.lastUpdated')}
              </span>

              <strong>
                {new Date(
                  property.updated_at
                ).toLocaleDateString()}
              </strong>

            </div>

          </div>

        </div>

        {/* Description */}

        <div className="details-section">

          <div className="details-section-heading">

            <div>

              <h3>
                {t(
                  'properties.details.descriptionSection'
                )}
              </h3>

              <p>
                {t(
                  'properties.details.descriptionSectionDescription'
                )}
              </p>

            </div>

          </div>

          <div className="property-description">

            {property.description ||
              t('properties.details.noDescription')}

          </div>

        </div>

        {/* Images */}

        <div className="details-section">

          <div className="details-section-heading">

            <div>

              <h3>
                {t('properties.details.images')}
              </h3>

              <p>
                {t(
                  'properties.details.imagesDescription'
                )}
              </p>

            </div>

            <span className="images-count">

              {property.images?.length || 0}{' '}

              {t(
                'properties.details.imageCount'
              )}

            </span>

          </div>

          <PropertyImageSlider
            images={property.images || []}
            alt={`${t('properties.details.title')} #${property.id}`}
          />

        </div>

      </div>

    </div>
  )
}

export default PropertyDetails