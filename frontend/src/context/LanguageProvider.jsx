import {
  useEffect,
  useState,
} from 'react'

import LanguageContext from './LanguageContext'

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en'
  })

  const direction = language === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = direction

    localStorage.setItem('language', language)
  }, [language, direction])

  function toggleLanguage() {
    setLanguage((currentLanguage) =>
      currentLanguage === 'en' ? 'ar' : 'en'
    )
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        direction,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider