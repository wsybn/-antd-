import React, { FC, CSSProperties, ReactNode } from 'react';
type MenuMode = 'horizontal' | 'vertical';
export interface MenuProps {
    /** 默认激活的菜单项索引 */
    defaultIndex?: string;
    className?: string;
    /** 菜单模式：横向或纵向 */
    mode?: MenuMode;
    style?: CSSProperties;
    /** 选中菜单项时的回调 */
    onSelect?: (selectedIndex: string) => void;
    /** 默认展开的子菜单（仅纵向模式） */
    defaultOpenSubMenus?: string[];
    children?: ReactNode;
}
interface IMenuContext {
    index: string;
    onSelect?: (selectedIndex: string) => void;
    mode?: MenuMode;
    defaultOpenSubMenus?: string[];
}
export declare const MenuContext: React.Context<IMenuContext>;
/**
 * 为站点提供导航的菜单，支持横向 / 纵向与下拉子菜单。
 *
 * ```javascript
 * import { Menu } from 'comstorage'
 *
 * // 配合 Menu.Item、Menu.SubMenu
 * ```
 */
export declare const Menu: FC<MenuProps>;
export default Menu;
//# sourceMappingURL=menu.d.ts.map