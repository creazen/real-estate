import { useTranslation } from '../../translations/usetranslation'

import './RequestDetails.css'

function RequestDetails({ request, onClose }) {
  const { t } = useTranslation()

  const property = request.property

  function getStatusLabel(status) {
    return t(`request.details.statusValues.${status}`)
  }

  function getPropertyTypeLabel(type) {
    return t(`request.details.propertyTypes.${type}`)
  }

  return (
    <div className="request-details-overlay">
      <div className="request-details-modal">

        {/* Header */}

        <div className="request-details-header">
          <div>
            <span>
              {t('request.details.requestNumber')} #{request.id}
            </span>

            <h2>
              {t('request.details.title')}
            </h2>
          </div>

          <button
            type="button"
            className="request-details-close"
            onClick={onClose}
            aria-label={t('request.details.close')}
          >
            ×
          </button>
        </div>


        <div className="request-details-content">

          {/* Client Information */}

          <section className="request-details-section">

            <div className="request-details-section-title">
              <span>01</span>

              <h3>
                {t('request.details.clientInformation')}
              </h3>
            </div>

            <div className="request-details-grid">

              <div className="request-details-field">
                <span>
                  {t('request.details.clientName')}
                </span>

                <strong>
                  {request.client_name}
                </strong>
              </div>


              <div className="request-details-field">
                <span>
                  {t('request.details.age')}
                </span>

                <strong>
                  {request.client_age}
                </strong>
              </div>


              <div className="request-details-field">
                <span>
                  {t('request.details.phone')}
                </span>

                <strong>
                  {request.phone}
                </strong>
              </div>


              <div className="request-details-field">
                <span>
                  Email
                </span>

                <strong>
                  {request.email || 'Not provided'}
                </strong>
              </div>


              <div className="request-details-field">
                <span>
                  {t('request.details.currentArea')}
                </span>

                <strong>
                  {request.current_area}
                </strong>
              </div>

            </div>

          </section>


          {/* Property Information */}

          <section className="request-details-section">

            <div className="request-details-section-title">
              <span>02</span>

              <h3>
                {t('request.details.propertyInformation')}
              </h3>
            </div>


            <div className="request-details-property">

              <div className="request-details-grid">

                <div className="request-details-field">
                  <span>
                    {t('request.details.propertyType')}
                  </span>

                  <strong>
                    {property?.property_type
                      ? getPropertyTypeLabel(
                          property.property_type
                        )
                      : '—'}
                  </strong>
                </div>


                <div className="request-details-field">
                  <span>
                    {t('request.details.governorate')}
                  </span>

                  <strong>
                    {property?.governorate || '—'}
                  </strong>
                </div>
                <div className="request-details-field">
                  <span>
                    {t('request.details.location')}
                  </span>

                  <strong>
                    {property?.location || '—'}
                  </strong>
                </div>


                <div className="request-details-field">
                  <span>
                    {t('request.details.area')}
                  </span>

                  <strong>
                    {property?.area? `${property.area} ${t('request.details.units.squareMeter')}`: '—'}
                  </strong>
                </div>


                <div className="request-details-field">
                  <span>
                    {t('request.details.askingPrice')}
                  </span>

                  <strong>
                    {property?.asking_price
                      ? `${Number(
                          property.asking_price
                        ).toLocaleString('en-US')} ${t(
                          'request.details.units.egp'
                        )}`
                      : '—'}
                  </strong>
                </div>


                <div className="request-details-field">
                  <span>
                    {t('request.details.status')}
                  </span>

                  <strong>
                    {property?.status || '—'}
                  </strong>
                </div>

              </div>


              {/* Property Description */}

              {property?.description ? (
                <div className="request-details-description">

                  <span>
                    {t('request.details.propertyDescription')}
                  </span>

                  <p>
                    {property.description}
                  </p>

                </div>
              ) : (
                <div className="request-details-description">
                  <span>
                    {t('request.details.propertyDescription')}
                  </span>

                  <p>
                    {t('request.details.noDescription')}
                  </p>
                </div>
              )}


              {/* Property Images */}

              {property?.images?.length > 0 && (
                <div className="request-details-images">

                  <div className="request-details-images-header">

                    <span>
                      {t('request.details.images')}
                    </span>

                    <strong>
                      {property.images.length}{' '}
                      {t('request.details.imageCount')}
                    </strong>

                  </div>


                  <div className="request-details-images-grid">

                    {property.images.map((image) => (
                      <div
                        key={image.id}
                        className="request-details-image"
                      >
                        <img
                          src={image.image}
                          alt={`${t(
                            'request.details.property'
                          )} ${property.id}`}
                        />
                      </div>
                    ))}

                  </div>

                </div>
              )}

            </div>

          </section>


          {/* Request Status */}

          <section className="request-details-section">

            <div className="request-details-section-title">
              <span>03</span>

              <h3>
                {t('request.details.requestInformation')}
              </h3>
            </div>


            <div className="request-details-status-row">

              <div className="request-details-status-info">

                <span>
                  {t('request.details.status')}
                </span>
                <strong
                  className={`request-details-status request-details-status-${request.status}`}
                >
                  {getStatusLabel(request.status)}
                </strong>

              </div>


              <div className="request-details-status-info">

                <span>
                  {t('request.details.assignedTo')}
                </span>

                <strong>
                  {request.assigned_to?.username ||
                    t('request.details.notAssigned')}
                </strong>

              </div>

            </div>

          </section>

        </div>


        {/* Footer */}

        <div className="request-details-footer">

          <button
            type="button"
            className="request-details-footer-close"
            onClick={onClose}
          >
            {t('request.details.close')}
          </button>

        </div>

      </div>
    </div>
  )
}

export default RequestDetails