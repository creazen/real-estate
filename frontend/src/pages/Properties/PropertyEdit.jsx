import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { apiRequest } from '../../services/api'
import { useTranslation } from '../../translations/usetranslation'

import './PropertyEdit.css'

function PropertyEdit() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { t } = useTranslation()

  const [property, setProperty] = useState(null)
  const [governorates, setGovernorates] = useState([])

  const [formData, setFormData] = useState({
    property_type: '',
    governorate: '',
    location: '',
    area: '',
    asking_price: '',
    status: '',
    description: '',
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        setError('')

        const [propertyData, governoratesData] = await Promise.all([
          apiRequest(`/properties/${id}/`),
          apiRequest('/properties/governorates/'),
        ])

        setProperty(propertyData)
        setGovernorates(governoratesData)

        setFormData({
          property_type: propertyData.property_type || '',
          governorate: propertyData.governorate || '',
          location: propertyData.location || '',
          area: propertyData.area || '',
          asking_price: propertyData.asking_price || '',
          status: propertyData.status || 'available',
          description: propertyData.description || '',
        })
      } catch (err) {
        setError(
          err.message ||
            t('properties.edit.errors.loadProperty')
        )
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [id])

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      setSaving(true)
      setError('')
      setSuccess('')

      const selectedGovernorate = governorates.find(
        (governorate) =>
          governorate.name === formData.governorate
      )

      if (!selectedGovernorate) {
        setError(
          t('properties.edit.errors.invalidGovernorate')
        )
        return
      }

      const payload = {
        property_type: formData.property_type,
        governorate: selectedGovernorate.id,
        location: formData.location,
        area: formData.area,
        asking_price: formData.asking_price,
        status: formData.status,
        description: formData.description,
      }

      await apiRequest(`/properties/${id}/`, {
        method: 'PUT',
        body: payload,
      })

      setSuccess(
        t('properties.edit.success')
      )

      setTimeout(() => {
        navigate(`/properties/${id}`)
      }, 700)
    } catch (err) {
      setError(
        err.message ||
          t('properties.edit.errors.updateProperty')
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="property-edit-page">
        <div className="property-edit-card">
          <div className="edit-loading">
            {t('properties.edit.loading')}
          </div>
        </div>
      </div>
    )
  }

  if (error && !property) {
    return (
      <div className="property-edit-page">
        <div className="property-edit-error">
          {error}
        </div>

        <Link
          to="/properties"
          className="secondary-button"
        >
          {t('properties.edit.backToProperties')}
        </Link>
      </div>
    )
  }

  if (!property) {
    return null
  }

  return (
    <div className="property-edit-page">

      <div className="page-heading page-heading-row">

        <div>
          <h2>
            {t('properties.edit.title')}
          </h2>
          <p>
            {t('properties.edit.description', {
              id: property.id,
            })}
          </p>
        </div>

        <div className="page-actions">

          <Link
            to={`/properties/${property.id}`}
            className="secondary-button"
          >
            {t('properties.edit.cancel')}
          </Link>

        </div>

      </div>

      <div className="property-edit-card">

        <form onSubmit={handleSubmit}>

          <div className="edit-section">

            <div className="edit-section-heading">

              <h3>
                {t('properties.edit.propertyInformation')}
              </h3>

              <p>
                {t(
                  'properties.edit.propertyInformationDescription'
                )}
              </p>

            </div>

            <div className="edit-form-grid">

              <div className="form-group">

                <label htmlFor="property_type">
                  {t('properties.edit.propertyType')}
                </label>

                <select
                  id="property_type"
                  name="property_type"
                  value={formData.property_type}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    {t(
                      'properties.edit.selectPropertyType'
                    )}
                  </option>

                  <option value="apartment">
                    {t('properties.create.apartment')}
                  </option>

                  <option value="villa">
                    {t('properties.create.villa')}
                  </option>

                  <option value="land">
                    {t('properties.create.land')}
                  </option>

                  <option value="commercial">
                    {t('properties.create.commercial')}
                  </option>

                  <option value="other">
                    {t('properties.create.other')}
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label htmlFor="governorate">
                  {t('properties.edit.governorate')}
                </label>

                <select
                  id="governorate"
                  name="governorate"
                  value={formData.governorate}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    {t(
                      'properties.edit.selectGovernorate'
                    )}
                  </option>

                  {governorates.map((governorate) => (
                    <option
                      key={governorate.id}
                      value={governorate.name}
                    >
                      {governorate.name}
                    </option>
                  ))}

                </select>

              </div>


              <div className="form-group form-group-full">

                <label htmlFor="location">
                  {t('properties.edit.location')}
                </label>

                <input
                  id="location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder={t(
                    'properties.edit.locationPlaceholder'
                  )}
                  required
                />

              </div>


              <div className="form-group">

                <label htmlFor="area">
                  {t('properties.edit.area')}
                </label>

                <div className="input-with-unit">
                  <input
                    id="area"
                    name="area"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.area}
                    onChange={handleChange}
                    placeholder={t(
                      'properties.edit.areaPlaceholder'
                    )}
                    required
                  />

                  <span>
                    {t('properties.create.squareMeter')}
                  </span>

                </div>

              </div>


              <div className="form-group">

                <label htmlFor="asking_price">
                  {t('properties.edit.askingPrice')}
                </label>

                <div className="input-with-unit">

                  <input
                    id="asking_price"
                    name="asking_price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.asking_price}
                    onChange={handleChange}
                    placeholder={t(
                      'properties.edit.askingPricePlaceholder'
                    )}
                    required
                  />

                  <span>
                    {t('properties.create.egp')}
                  </span>

                </div>

              </div>


              <div className="form-group">

                <label htmlFor="status">
                  {t('properties.edit.status')}
                </label>

                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >

                  <option value="available">
                    {t('properties.create.available')}
                  </option>

                  <option value="sold">
                    {t('properties.create.sold')}
                  </option>

                  <option value="hidden">
                    {t('properties.create.hidden')}
                  </option>

                </select>

              </div>

            </div>

          </div>


          <div className="edit-section">

            <div className="edit-section-heading">

              <h3>
                {t(
                  'properties.edit.descriptionSection'
                )}
              </h3>

              <p>
                {t(
                  'properties.edit.descriptionSectionDescription'
                )}
              </p>

            </div>

            <div className="form-group">

              <label htmlFor="description">
                {t(
                  'properties.edit.propertyDescription'
                )}
              </label>

              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder={t(
                  'properties.edit.propertyDescriptionPlaceholder'
                )}
                rows="7"
              />

            </div>

          </div>


          {error && (
            <div className="edit-form-error">
              {error}
            </div>
          )}


          {success && (
            <div className="edit-form-success">
              {success}
            </div>
          )}


          <div className="edit-form-actions">

            <Link
              to={`/properties/${property.id}`}
              className="secondary-button"
            >
              {t('properties.edit.cancel')}
            </Link>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? t('properties.edit.saving')
                : t('properties.edit.saveChanges')}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default PropertyEdit