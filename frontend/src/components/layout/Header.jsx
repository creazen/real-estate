import { useTranslation } from '../../translations/usetranslation'
import { useLanguage } from '../../context/useLanguage'
import './Header.css'

function Header({ sidebarOpen, onSidebarToggle }) {
  const { t } = useTranslation()
  const { language, toggleLanguage } = useLanguage()

  return (
    <header className="header">

      <div className="header-left">

        <button
          type="button"
          className="header-sidebar-toggle"
          onClick={onSidebarToggle}
          aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
          title={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
        >
          {sidebarOpen ? '‹' : '›'}
        </button>

        <div className="header-title">
          <h1>{t('layout.header.title')}</h1>

          <p>{t('layout.header.description')}</p>
        </div>

      </div>

      <div className="header-actions">

        <button
          type="button"
          className="header-language"
          onClick={toggleLanguage}
        >
          {language === 'en' ? 'العربية' : 'English'}
        </button>

        <div className="header-user">
          <span>
            {t('layout.header.admin')}
          </span>
        </div>

      </div>

    </header>
  )
}

export default Header