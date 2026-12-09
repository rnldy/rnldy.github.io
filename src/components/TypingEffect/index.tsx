'use client';

// Modules
import { useEffect, useState } from 'react';
import cn from 'classnames'

// Types
import type { TTypingEffectProps } from './TypingEffect.type';

// Styles
import styles from './styles.module.css';

// Constants
import { TYPING_EFFECT_DEFAULT_PROPS } from '@/components/TypingEffect/TypingEffect.constant'

const TypingEffect = (props: TTypingEffectProps) => {
  const {
    className,
    deleteSpeed = TYPING_EFFECT_DEFAULT_PROPS.deleteSpeed,
    pauseDuration = TYPING_EFFECT_DEFAULT_PROPS.pauseDuration,
    texts,
    typeSpeed = TYPING_EFFECT_DEFAULT_PROPS.typeSpeed
  } = props

  const typingEffectCN = cn(className, styles.typing_effect)

  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (texts.length === 0) return;

    const currentText = texts[textIndex % texts.length];

    // Once the current text is deleted, move to the next one.
    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
      return;
    }

    // Wait before starting to delete a completed phrase.
    if (!isDeleting && charIndex === currentText.length) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);

      return () => clearTimeout(timeout);
    }

    // Type or delete one character at a time.
    const timeout = setTimeout(
      () => {
        setCharIndex((previous) =>
          isDeleting ? previous - 1 : previous + 1,
        );
      },
      isDeleting ? deleteSpeed : typeSpeed,
    );

    return () => clearTimeout(timeout);
  }, [
    texts,
    textIndex,
    charIndex,
    isDeleting,
    typeSpeed,
    deleteSpeed,
    pauseDuration,
  ]);

  if (texts.length === 0) return null;

  const currentText = texts[textIndex % texts.length];
  const displayedText = currentText.slice(0, charIndex);

  return (
    <span className={typingEffectCN}>
      <span aria-hidden="true">{displayedText ?? '\u00A0'}</span>
      <span className={styles.cursor} aria-hidden="true">
        |
      </span>
      <span className={styles.screen_reader_only}>
        {currentText}
      </span>
    </span>
  );
};

export default TypingEffect;
