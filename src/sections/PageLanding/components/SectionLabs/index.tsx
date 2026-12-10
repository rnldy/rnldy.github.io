// Modules
import cn from 'classnames'

// Types
import { FC, HTMLAttributes } from 'react'

// Styles
import styles from '../../styles.module.css'

// Components
import Image from 'next/image'
import { Button, Text } from '@labs-ui/react-core'
import ParticleReveal from '@/components/ParticleReveal/ParticleReveal'
import Icon from '@/components/Icon'

// Assets
import labsUILogo from '@/assets/labs-ui-logo.png'

const SectionLabs: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  const { className, ...restProps } = props

  const sectionLabsCN = cn(className, styles.page_section, styles.section_labs)

  return (
    <div className={sectionLabsCN} id={'labs-project-section'} {...restProps}>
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
  )
}

export default SectionLabs
