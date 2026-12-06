'use client'

// Modules
import { useParams } from 'next/navigation'
import cn from 'classnames'

// Types
import type { FC } from 'react'
import type { TDesktopHeaderProps } from './DesktopHeader.type'

// Styles
import styles from './styles.module.css'

// Components
import { Text } from '@labs-ui/react-core'

// Constants
import Link from 'next/link'

const DesktopHeader: FC<TDesktopHeaderProps> = (props) => {
  const {
    className,
    headerMenus,
    ...restProps
  } = props

  const desktopHeaderCN = cn(className, styles.desktop_header)

  const params = useParams()
  console.log({ params })

  return (
    <div
      className={desktopHeaderCN}
      {...restProps}
    >
      <div className={styles.header_menu}>
        {headerMenus.map(menu => {
          const { label, url = '#' } = menu

          return (
            <Link key={label.toLocaleLowerCase()} href={url}>
              <div className={styles.menu_item}>
                <Text
                  as={'span'}
                >
                  {label}
                </Text>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default DesktopHeader
