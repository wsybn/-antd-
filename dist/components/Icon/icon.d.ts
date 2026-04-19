import { FC } from 'react';
import { FontAwesomeIconProps } from '@fortawesome/react-fontawesome';
export type ThemeProps = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'light' | 'dark';
export interface IconProps extends FontAwesomeIconProps {
    theme?: ThemeProps;
    /** 部分 @fortawesome 类型未声明 className，在此补充 */
    className?: string;
}
/**
 * 基于 react-fontawesome 的图标封装。
 *
 * 详见 https://github.com/FortAwesome/react-fontawesome#basic
 *
 * Solid 免费图标：https://fontawesome.com/icons?d=gallery&s=solid&m=free
 *
 * ### 引用方式
 *
 * ~~~js
 * import { Icon } from 'comstorage'
 * ~~~
 */
export declare const Icon: FC<IconProps>;
export default Icon;
//# sourceMappingURL=icon.d.ts.map