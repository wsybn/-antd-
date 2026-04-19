import { FC, ReactElement } from 'react';
import { type InputProps } from '../Input';
interface DataSourceObject {
    value: string;
}
export type DataSourceType<T = {}> = T & DataSourceObject;
export interface AutoCompleteProps extends Omit<InputProps, 'onSelect' | 'onChange'> {
    /**
     * 返回输入建议的方法，可返回同步数组或异步 Promise
     * type DataSourceType<T = {}> = T & DataSourceObject
     */
    fetchSuggestions: (str: string) => DataSourceType[] | Promise<DataSourceType[]>;
    /** 点击选中建议项时触发 */
    onSelect?: (item: DataSourceType) => void;
    /** 文本框发生改变的时候触发的事件 */
    onChange?: (value: string) => void;
    /** 支持自定义渲染下拉项，返回 ReactElement */
    renderOption?: (item: DataSourceType) => ReactElement;
}
/**
 * 输入框自动完成功能。当输入值需要自动完成时使用，支持同步和异步两种方式
 * 支持 Input 组件的全部能力，并支持键盘导航
 * ### 引用方法
 *
 * ~~~js
 * import { AutoComplete } from 'comstorage'
 * ~~~
 */
export declare const AutoComplete: FC<AutoCompleteProps>;
export default AutoComplete;
//# sourceMappingURL=autoComplete.d.ts.map