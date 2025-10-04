"use client"

import React from "react"
import { useLang } from "@/components/language-provider"

export function LanguageSwitcher() {
  const { lang } = useLang()

  return (
  <div>
      <span className="px-3 py-1 rounded bg-card text-sm">{lang === 'en' ? 'English' : lang}</span>
    </div>
  )
}
