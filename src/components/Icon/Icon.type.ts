// Types
import type { CSSProperties, SVGProps } from 'react';
import type { TIconName } from './iconNames.type';

export type TIconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type TIconColor = 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'error' | 'information';

export type TIconProps = {
  /** Set `Text`'s color. If set to be "primary", "secondary", "tertiary", "success", "warning", "error", or "information it will use 500-based token color  */
  color?: TIconColor | CSSProperties['color']
  /** Set the icon name based on available icons added via npm run add:icons */
  name: TIconName;
  /** Set the size of the icon */
  size?: TIconSize;
} & Omit<SVGProps<SVGSVGElement>, 'color' | 'name' | 'size'>
