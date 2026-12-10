// Styles
import styles from '@/sections/PageLanding/styles.module.css'

// Components
import DesktopHeader from '@/sections/PageLanding/components/DesktopHeader/DesktopHeader'
import SectionLabs from '@/sections/PageLanding/components/SectionLabs'
import SectionIntro from '@/sections/PageLanding/components/SectionIntro'

// Constants
import { PAGE_LANDING_SECTION } from '@/sections/PageLanding/PageLanding.constant'

export default function Home() {
  return (
    <div className={styles.page_landing}>
      <DesktopHeader />

      <SectionIntro id={PAGE_LANDING_SECTION.intro.id}/>


      <SectionLabs id={PAGE_LANDING_SECTION.labs.id}/>
    </div>
  )
}
