import { NavLink } from 'react-router-dom'
import { useTranslation } from '../../translations/usetranslation'
import './Sidebar.css'
import {logout} from '../../services/api'

function Sidebar({ open, onToggle }) {
  const { t } = useTranslation()

  const handleNavigation = () => {
    if (window.innerWidth <= 700) {
      onToggle()
    }
  }

  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : 'sidebar-closed'}`}>

      <div className="sidebar-header">

        <div className="sidebar-brand">

          <span className="sidebar-brand-icon">
            RE
          </span>

          <div className="sidebar-brand-content">
            <span className="sidebar-brand-text">
              {t('layout.brand')}
            </span>

            <span className="sidebar-management">
              {t('layout.management')}
            </span>
          </div>

        </div>

        <button
          type="button"
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label={open ? 'Hide sidebar' : 'Show sidebar'}
          title={open ? 'Hide sidebar' : 'Show sidebar'}
        >
          {open ? '‹' : '›'}
        </button>

      </div>

      <nav className="sidebar-nav">

        <NavLink
          to="/dashboard"
          onClick={handleNavigation}
        >
          {t('layout.navigation.dashboard')}
        </NavLink>

        <NavLink
          to="/properties"
          onClick={handleNavigation}
        >
          {t('layout.navigation.properties')}
        </NavLink>

        <NavLink
          to="/governorates"
          onClick={handleNavigation}
        >
          {t('layout.navigation.governorates')}
        </NavLink>

        <NavLink
          to="/requests/sale"
          onClick={handleNavigation}
        >
          {t('layout.navigation.saleRequests')}
        </NavLink>

        <NavLink
          to="/requests/search"
          onClick={handleNavigation}
        >
          {t('layout.navigation.searchRequests')}
        </NavLink>

        <NavLink
          to="/landing"
          onClick={handleNavigation}
        >
          {t('layout.navigation.landingPage')}
        </NavLink>

        <NavLink
          to="/accounts/users"
          onClick={handleNavigation}
        >
          {t('layout.navigation.users')}
        </NavLink>

        <NavLink
          to="/accounts/roles"
          onClick={handleNavigation}
        >
          {t('layout.navigation.roles')}
        </NavLink>

        <NavLink
          to="/accounts/invitations"
          onClick={handleNavigation}
        >
          {t('layout.navigation.invitations')}
        </NavLink>

      </nav>

      <div className="sidebar-footer">

        <button
          type="button"
          className="sidebar-logout"
          onClick={logout}
        >
          {t('layout.logout')}
        </button>

      </div>

    </aside>
  )
}

export default Sidebar