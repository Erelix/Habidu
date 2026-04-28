import type { ReactNode } from 'react'

export interface Navigation {
  segment: string
  title: string
  icon?: ReactNode
}
