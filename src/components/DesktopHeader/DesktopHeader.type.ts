// Types
import type { HTMLAttributes } from 'react'

export type DesktopHeaderMenu = {
  label: string
  url: string
}

export type TDesktopHeaderProps = {
  headerMenus: DesktopHeaderMenu[]
} & HTMLAttributes<HTMLDivElement>
