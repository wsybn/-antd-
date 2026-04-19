import React, { ReactElement, InputHTMLAttributes, ChangeEvent } from 'react';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
type InputSize = 'lg' | 'sm';
export interface InputProps extends Omit<InputHTMLAttributes<HTMLElement>, 'size'> {
    /** 是否禁用 */
    disabled?: boolean;
    /** 尺寸：lg | sm */
    size?: InputSize;
    /** 右侧图标 */
    icon?: IconProp;
    /** 前缀区域 */
    prepend?: string | ReactElement;
    /** 后缀区域 */
    append?: string | ReactElement;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}
/**
 * 输入框：最基础的表单文本控件封装。
 *
 * ~~~js
 * import { Input } from 'comstorage'
 * ~~~
 *
 * 支持原生 input 的常见属性。
 */
export declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;
export default Input;
//# sourceMappingURL=input.d.ts.map