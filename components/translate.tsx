"use client"

import React from 'react'
import { useLang } from './language-provider'

export function T({ k }: { k: string }) {
  const { t } = useLang()
  return <>{t(k)}</>
}
