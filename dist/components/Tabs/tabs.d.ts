import { FC, CSSProperties, ReactNode } from 'react';
type TabPosition = 'line' | 'card';
export interface TabsProps {
    defaultIndex?: number;
    className?: string;
    style?: CSSProperties;
    onSelect?: (selectedIndex: number) => void;
    type?: TabPosition;
    children?: ReactNode;
}
export declare const Tabs: FC<TabsProps>;
export default Tabs;
//# sourceMappingURL=tabs.d.ts.map