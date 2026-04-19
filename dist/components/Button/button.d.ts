import * as React from 'react';
export type ButtonSize = 'lg' | 'sm';
export type ButtonType = 'primary' | 'default' | 'danger' | 'link';
/** 与字符串字面量类型配合使用，便于 App 中统一引用 */
export declare const buttonTypes: {
    readonly Primary: "primary";
    readonly Default: "default";
    readonly Danger: "danger";
    readonly Link: "link";
};
export declare const buttonSizes: {
    readonly Large: "lg";
    readonly Small: "sm";
};
interface BaseButtonProps {
    className?: string;
    /** 设置 Button 的禁用 */
    disabled?: boolean;
    /** 设置 Button 的尺寸 */
    size?: ButtonSize;
    /** 设置 Button 的类型 */
    btnType?: ButtonType;
    children?: React.ReactNode;
}
type NativeButtonProps = BaseButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
};
type AnchorButtonProps = BaseButtonProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
};
export type ButtonProps = NativeButtonProps | AnchorButtonProps;
/**
 * 页面中最常用的的按钮元素，适合于完成特定的交互，支持 HTML button 和 a 链接 的所有属性
 */
export declare const Button: (props: ButtonProps) => import("react/jsx-runtime").JSX.Element;
export default Button;
//# sourceMappingURL=button.d.ts.map