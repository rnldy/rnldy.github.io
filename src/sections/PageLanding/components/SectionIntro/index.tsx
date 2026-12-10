// Modules
import cn from 'classnames'

// Types
import type { FC, HTMLAttributes } from 'react'

// Styles
import styles from '../../styles.module.css'

// Components
import Link from 'next/link'
import { Divider, Text } from '@labs-ui/react-core'
import TypingEffect from '@/components/TypingEffect'
import Icon from '@/components/Icon'

// Constants
import { PAGE_LANDING_SECTION } from '../../PageLanding.constant'

const SKILLS = [
  'React Developer',
  'Design System Creator',
  'UI Component Builder',
]

const SectionIntro: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  const { className, ...restProps } = props

  const sectionIntroCN = cn(className, styles.page_section, styles.section_intro)

  return (
    <div className={sectionIntroCN} {...restProps}>
      <div className={styles.section_content}>
        <Text
          className={styles.intro_name}
          align={'center'}
          weight={'bold'}
          variant={'highEmphasis'}
        >
          Renaldy
        </Text>
        <Text size={'h4'}>
          <TypingEffect texts={SKILLS}/>
        </Text>
      </div>
      <div className={styles.intro_hooks}>
        <Divider style={{ width: '30%' }} />
        <Link className={styles.hooks_link} href={`#${PAGE_LANDING_SECTION.labs.id}`}>
          <Icon name={'ic-chevron-down'} size={'sm'} />
          <Text>Scroll to explore</Text>
          <Icon name={'ic-chevron-down'} size={'sm'} />
        </Link>
        <Divider style={{ width: '30%' }} />
      </div>
    </div>
  )
}

export default SectionIntro
