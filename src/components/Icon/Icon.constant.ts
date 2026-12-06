// Types
import type { TIconColor, TIconProps, TIconSize } from '@/components/Icon/Icon.type';

export const ICON_SIZES: TIconSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
export const ICON_SIZE: { [key in TIconSize]: key } = {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl'
};

export const ICON_COLORS: TIconColor[] = [
  'primary',
  'secondary',
  'tertiary',
  'success',
  'warning',
  'error',
  'information'
];
export const ICON_COLOR: { [key in TIconColor]: key } = {
  primary: 'primary',
  secondary: 'secondary',
  tertiary: 'tertiary',
  success: 'success',
  warning: 'warning',
  error: 'error',
  information: 'information'
};

export const ICON_DEFAULT_PROPS: Omit<TIconProps, 'name'> = {
  color: ICON_COLOR.secondary,
  size: ICON_SIZE.md
}
