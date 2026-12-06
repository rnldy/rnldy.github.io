// Modules
import cn from 'classnames'

// Styles
import styles from './PageLanding/styles.module.css'

// Components
import Image from 'next/image'
import { Button, Card, Text } from '@labs-ui/react-core'
import DesktopHeader from '@/components/DesktopHeader/DesktopHeader'
import ParticleReveal from '@/components/ParticleReveal/ParticleReveal'

// Constants
import { LANDING_HOME_MENU } from '@/constants/page.constant'

// Assets
import labsUILogo from '@/assets/labs-ui-logo.png'
import legionLogo from '@/assets/legion-logo.svg'
import Icon from '@/components/Icon'

export default function Home() {
  const introCN = cn(styles.page_section, styles.introduction)
  const labsProjectCN = cn(styles.page_section, styles.project_labs_ui)

  return (
    <div className={styles.page_landing}>
      <DesktopHeader
        className={styles.desktop_header}
        headerMenus={LANDING_HOME_MENU}
      />

      <div className={introCN} id={'intro-section'}>
        <div className={styles.section_content}>
          <Text
            size={'h3'}
            color={'white'}

          >
            Hello!
          </Text>
          <Text
            size={'h1'}
            weight={'bold'}
            color={'white'}
          >
            I'm Renaldy,
          </Text>
          <Text
            size={'h2'}
            color={'white'}
          >
            React web developer
          </Text>
        </div>
      </div>

      <div className={labsProjectCN} id={'labs-project-section'}>
        <ParticleReveal
          particleCount={64}
          duration={100}
        />

        <div className={styles.section_content}>
          <Image
            className={styles.labs_ui_logo}
            src={labsUILogo}
            alt={'labs-ui-logo'}
          />
          <Text
            className={styles.labs_ui_title}
            as={'h2'}
            size={'h2'}
            weight={'bold'}
          >
            Labs
            <Text
              as={'span'}
              color={'primary'}
              size={'h2'}
              weight={'bold'}
            >
              {` UI`}
            </Text>
          </Text>
          <Text className={styles.labs_ui_description}>
            Labs UI is my personal playground for experimenting with reusable React components, exploring UI patterns,
            and staying up to date with modern frontend technologies. A continuous work in progress, built to learn,
            experiment, and improve.
          </Text>
          <Button
            className={styles.labs_ui_link} variant={'outline'}
            rightIcon={(
              <Icon name={'ic-chevron-right'} />
            )}
          >
            {`Explore Labs UI`}
          </Button>
        </div>
      </div>
    </div>
  )
}
