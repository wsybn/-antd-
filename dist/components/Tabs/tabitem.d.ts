import { FC, ReactNode } from 'react';
export interface TabItemProps {
    /** 标签展示，支持字符串、图标等 */
    label: ReactNode;
    disabled?: boolean;
    className?: string;
    children?: ReactNode;
}
declare const TabItem: FC<TabItemProps>;
export default TabItem;
//# sourceMappingURL=tabitem.d.ts.map