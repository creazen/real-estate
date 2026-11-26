import { useTranslation } from '../../translations/usetranslation'

import './SearchRequestDetails.css'

function SearchRequestDetails({ request, onClose }) {
  const { t } = useTranslation()

  function getStatusLabel(status) {
    return t(`request.details.statusValues.${status}`)
  }

  return (
    <div className="search-request-details-overlay">
      <div className="search-request-details-modal">

        {/* ==========================================
            Header
            ========================================== */}

        <div className="search-request-details-header">
          <div>
            <span>
              {t('request.details.requestNumber')} #{request.id}
            </span>

            <h2>
              {t('request.searchDetails.title')}
            </h2>
          </div>

          <button
            type="button"
            className="search-request-details-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>


        <div className="search-request-details-content">

          {/* ==========================================
              Client Information
              ========================================== */}

          <section className="search-request-details-section">

            <div className="search-request-details-section-title">
              <span>01</span>

              <h3>
                {t('request.searchDetails.clientInformation')}
              </h3>
            </div>

            <div className="search-request-details-grid">

              <div className="search-request-details-field">
                <span>
                  {t('request.searchDetails.fullName')}
                </span>

                <strong>
                  {request.client_name}
                </strong>
              </div>

              <div className="search-request-details-field">
                <span>
                  {t('request.searchDetails.age')}
                </span>

                <strong>
                  {request.client_age}
                </strong>
              </div>

              <div className="search-request-details-field">
                <span>
                  {t('request.searchDetails.phone')}
                </span>

                <strong>
                  {request.phone}
                </strong>
              </div>

              <div className="search-request-details-field">
                <span>
                  {t('request.searchDetails.email')}
                </span>

                <strong>
                  {request.email ||
                    t('request.searchDetails.notProvided')}
                </strong>
              </div>

              <div className="search-request-details-field">
                <span>
                  {t('request.searchDetails.currentArea')}
                </span>

                <strong>
                  {request.current_area}
                </strong>
              </div>

            </div>

          </section>


          {/* ==========================================
              Search Requirements
              ========================================== */}

          <section className="search-request-details-section">

            <div className="search-request-details-section-title">
              <span>02</span>

              <h3>
                {t('request.searchDetails.searchRequirements')}
              </h3>
            </div>

            <div className="search-request-details-requirements">

              <div className="search-request-details-grid">

                <div className="search-request-details-field">
                  <span>
                    {t('request.searchDetails.propertyType')}
                  </span>

                  <strong>
                    {request.property_type ||
                      t('request.searchDetails.notProvided')}
                  </strong>
                </div>
                <div className="search-request-details-field">
                  <span>
                    {t('request.searchDetails.desiredArea')}
                  </span>

                  <strong>
                    {request.desired_area ||
                      t('request.searchDetails.notProvided')}
                  </strong>
                </div>

                <div className="search-request-details-field">
                  <span>
                    {t('request.searchDetails.budget')}
                  </span>

                  <strong>
                    {request.budget
                      ? `${Number(request.budget).toLocaleString('en-US')} ${t(
                          'request.searchDetails.units.egp'
                        )}`
                      : t('request.searchDetails.notProvided')}
                  </strong>
                </div>

                <div className="search-request-details-field">
                  <span>
                    {t('request.searchDetails.governorate')}
                  </span>

                  <strong>
                    {request.governorate ||
                      t('request.searchDetails.notProvided')}
                  </strong>
                </div>

              </div>


              {request.required_specs && (
                <div className="search-request-details-description">
                  <span>
                    {t('request.searchDetails.requiredSpecifications')}
                  </span>

                  <p>
                    {request.required_specs}
                  </p>
                </div>
              )}


              {request.notes && (
                <div className="search-request-details-description">
                  <span>
                    {t('request.searchDetails.notes')}
                  </span>

                  <p>
                    {request.notes}
                  </p>
                </div>
              )}

            </div>

          </section>


          {/* ==========================================
              Request Status
              ========================================== */}

          <section className="search-request-details-section">

            <div className="search-request-details-section-title">
              <span>03</span>

              <h3>
                {t('request.searchDetails.requestStatus')}
              </h3>
            </div>

            <div className="search-request-details-status-row">

              <div className="search-request-details-status-info">
                <span>
                  {t('request.searchDetails.currentStatus')}
                </span>

                <strong
                  className={`search-request-details-status search-request-details-status-${request.status}`}
                >
                  {getStatusLabel(request.status)}
                </strong>
              </div>


              <div className="search-request-details-status-info">
                <span>
                  {t('request.searchDetails.assignedTo')}
                </span>

                <strong>
                  {request.assigned_to?.username ||
                    t('request.searchDetails.notAssigned')}
                </strong>
              </div>

            </div>

          </section>

        </div>


        {/* ==========================================
            Footer
            ========================================== */}

        <div className="search-request-details-footer">

          <button
            type="button"
            className="search-request-details-footer-close"
            onClick={onClose}
          >
            {t('request.searchDetails.close')}
          </button>

        </div>

      </div>
    </div>
  )
}

export default SearchRequestDetails