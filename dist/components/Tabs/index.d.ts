import { FC } from 'react';
import { TabsProps } from './tabs';
import { TabItemProps } from './tabitem';
export type ITabsComponent = FC<TabsProps> & {
    Item: FC<TabItemProps>;
};
declare const TransTabs: ITabsComponent;
export default TransTabs;
//# sourceMappingURL=index.d.ts.map