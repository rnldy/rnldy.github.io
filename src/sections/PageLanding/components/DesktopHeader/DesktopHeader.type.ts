// Types
import type { HTMLAttributes } from 'react'

export type TDesktopHeaderMenuProps = {
  id: string
  isActive: boolean
  label: string
} & HTMLAttributes<HTMLDivElement>
