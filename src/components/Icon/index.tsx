// Modules
import cn from 'classnames';

// Types
import type { TIconColor, TIconProps } from './Icon.type';

// Styles
import styles from './styles.module.css';

// Constants
import { ICON_COLORS, ICON_DEFAULT_PROPS } from './Icon.constant';

const Icon = (props: TIconProps) => {
  const {
    className,
    color = ICON_DEFAULT_PROPS.color,
    name,
    size = ICON_DEFAULT_PROPS.size,
    ...rest
  } = props;
  const isDefinedColor = ICON_COLORS.includes(color! as TIconColor);

  const iconCN = cn(styles.labs_icon, className, styles[size!], {
    [styles[color!]]: isDefinedColor,
  });
  const iconColor = !isDefinedColor ? { color } : {};

  return (
    <svg className={iconCN} {...iconColor} {...rest}>
      <use href={`/IconSprites/sprites.svg#${name}`} />
    </svg>
  );
}

export default Icon;
