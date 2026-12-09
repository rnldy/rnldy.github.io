'use client'

// Modules
import { useEffect } from 'react'

// Types
import type { FC } from 'react'
import type { TSectionObserverProps } from './SectionObserver.type'

const SectionObserver: FC<TSectionObserverProps> = (props) => {
  const { onActiveSectionChange, sections } = props

  useEffect(() => {
    if (!sections.length) return

    // Find the DOM elements matching the provided section IDs.
    const sectionElements = sections
    .map((id) => document.getElementById(id))
    .filter((element): element is HTMLElement => element !== null)

    if (!sectionElements.length) return

    // Store the visibility ratio of each observed section.
    const sectionVisibilities = new Map<string, number>()

    // Track the current active section to avoid duplicate notifications.
    let currentActiveId = ''

    // Update the URL without triggering another scroll.
    const updateUrl = (id: string) => {
      const hash = `#${id}`

      if (window.location.hash === hash) return

      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}${hash}`
      )
    }

    // Observe the visibility of each selected section.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const { id } = entry.target as HTMLElement

          sectionVisibilities.set(
            id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          )
        })

        // Find the section occupying the largest visible area.
        let activeId = ''
        let maxRatio = 0

        sectionVisibilities.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio
            activeId = id
          }
        })

        if (!activeId || activeId === currentActiveId) return

        currentActiveId = activeId

        // Notify the parent about the active section.
        onActiveSectionChange?.(activeId)

        // Synchronize the URL with the active section.
        updateUrl(activeId)
      },
      {
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    )

    sectionElements.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [sections, onActiveSectionChange])

  return null
}

export default SectionObserver
