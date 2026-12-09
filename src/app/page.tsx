// Styles
import styles from './PageLanding/styles.module.css'

// Components
import DesktopHeader from './PageLanding/components/DesktopHeader/DesktopHeader'
import SectionLabs from './PageLanding/components/SectionLabs'
import SectionIntro from './PageLanding/components/SectionIntro'

// Constants
import { PAGE_LANDING_SECTION } from '@/app/PageLanding/PageLanding.constant'

export default function Home() {
  return (
    <div className={styles.page_landing}>
      <DesktopHeader />

      <SectionIntro id={PAGE_LANDING_SECTION.intro.id}/>


      <SectionLabs id={PAGE_LANDING_SECTION.labs.id}/>
    </div>
  )
}
