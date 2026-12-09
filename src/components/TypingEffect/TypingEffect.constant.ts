// Types
import { TTypingEffectProps } from './TypingEffect.type'

export const TYPING_EFFECT_DELETE_SPEED = 50 // In milliseconds
export const TYPING_EFFECT_PAUSE_DURATION = 3000 // In milliseconds
export const TYPING_EFFECT_TYPE_SPEED = 100 // In milliseconds

export const TYPING_EFFECT_DEFAULT_PROPS: TTypingEffectProps = {
  deleteSpeed: TYPING_EFFECT_DELETE_SPEED,
  pauseDuration: TYPING_EFFECT_PAUSE_DURATION,
  texts: [],
  typeSpeed: TYPING_EFFECT_TYPE_SPEED
}
