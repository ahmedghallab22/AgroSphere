"use client"

import React from "react"

type Translations = Record<string, Record<string, string>>

const TRANSLATIONS: Translations = {
  en: {
    'nav.features': 'Features',
    'nav.how': 'How It Works',
    'nav.pricing': 'Pricing',
    'nav.about': 'About',
    'nav.login': 'Log In',
    'nav.start': 'Start Free Trial',
    'hero.title': 'Smart Farming from Space',
    'hero.subtitle': 'Reduce crop losses, save water, and boost yields with real-time satellite monitoring.',
    'hero.cta': 'Try Free for 14 Days',
    'hero.demo': 'Watch Demo',
    'login.welcome': 'Welcome back',
    'login.description': 'Enter your credentials to access your farm dashboard',
    'settings.title': 'Settings',
    'settings.subtitle': 'Manage your account and preferences',
    'dashboard.subtitle': 'Monitor your fields in real-time',
  },
}

const LangContext = React.createContext<{
  lang: string
  setLang: (l: string) => void
  t: (key: string, vars?: Record<string, string>) => string
} | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = React.useState(() => {
    if (typeof window === 'undefined') return 'en'
    return localStorage.getItem('lang') || 'en'
  })

  React.useEffect(() => {
    localStorage.setItem('lang', lang)
    // always set document lang and LTR direction (Arabic removed)
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
      document.documentElement.dir = 'ltr'
    }
  }, [lang])

  const t = React.useCallback((key: string, vars?: Record<string, string>) => {
    const val = (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS['en'][key] || key
    if (!vars) return val
    return Object.keys(vars).reduce((s, k) => s.replace(new RegExp(`\\{\\s*${k}\\s*\\}`, 'g'), vars[k]), val)
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = React.useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
