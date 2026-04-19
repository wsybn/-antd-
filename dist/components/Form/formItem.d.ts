import { FC, ReactNode } from 'react';
import { CustomRule } from './useStore';
export type SomeRequired<T, K extends keyof T> = Required<Pick<T, K>> & Omit<T, K>;
export interface FormItemProps {
    /** 字段名 */
    name: string;
    /** 标签文案 */
    label?: string;
    children?: ReactNode;
    /** 子组件上受控值的属性名，如 checkbox 为 checked */
    valuePropName?: string;
    /** 收集值的时机，如 onChange */
    trigger?: string;
    /** 将事件转为字段值的函数 */
    getValueFromEvent?: (event: any) => any;
    /** 校验规则（async-validator） */
    rules?: CustomRule[];
    /** 触发校验的时机，如 onBlur */
    validateTrigger?: string;
}
export declare const FormItem: FC<FormItemProps>;
export default FormItem;
//# sourceMappingURL=formItem.d.ts.map