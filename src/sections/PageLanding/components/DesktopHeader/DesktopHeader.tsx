'use client'

// Modules
import { useEffect, useState } from 'react'
import cn from 'classnames'

// Types
import type { FC, HTMLAttributes } from 'react'

// Styles
import styles from './styles.module.css'

// Components
import SectionObserver from '@/components/SectionObserver'
import DesktopHeaderMenu from './DesktopHeaderMenu'

// Constants
import { PAGE_LANDING_SECTION } from '../../../PageLanding/PageLanding.constant'

const DesktopHeader: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  const {
    className,
    ...restProps
  } = props
  const sectionIds = Object.values(PAGE_LANDING_SECTION).map(section => section.id)

  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  const desktopHeaderCN = cn(className, styles.desktop_header, {
    [`${styles.visible}`]: isVisible
  })

  useEffect(() => {
    const heroSection = document.getElementById('section-intro');

    if (!heroSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show the header once the hero is no longer
        // occupying most of the viewport.
        setIsVisible(entry.intersectionRatio <= 0.5);
      },
      {
        threshold: [0, 0.5, 1],
      },
    );

    observer.observe(heroSection);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SectionObserver sections={sectionIds} onActiveSectionChange={setActiveSection}/>
      <div
        className={desktopHeaderCN}
        {...restProps}
      >
        {Object.values(PAGE_LANDING_SECTION).map(section => {
          const { id, label } = section

          return (
            <DesktopHeaderMenu
              key={id}
              id={id}
              label={label}
              isActive={activeSection === id}
            />
          )
        })}
      </div>
    </>
  )
}

export default DesktopHeader
