// Modules
import cn from 'classnames'

// Types
import type { FC } from 'react'
import type { TDesktopHeaderMenuProps } from './DesktopHeader.type'

// Styles
import styles from './styles.module.css'

// Components
import Link from 'next/link'
import { Text } from '@labs-ui/react-core'

const DesktopHeaderMenu: FC<TDesktopHeaderMenuProps> = (props) => {
  const { id, isActive, label } = props

  const menuCN = cn(styles.menu_item, {
    [`${styles.active}`]: isActive
  })

  return (
    <Link
      className={menuCN}
      key={id}
      href={`#${id}`}
      aria-disabled={isActive}
    >
      <Text>
        {label}
      </Text>
    </Link>
  )
}

export default DesktopHeaderMenu
