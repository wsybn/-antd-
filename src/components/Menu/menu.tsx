import React, { FC, useState, createContext, CSSProperties, ReactNode } from 'react'
import classNames from 'classnames'
import { MenuItemProps } from './menuItem'

type MenuMode = 'horizontal' | 'vertical'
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

export const MenuContext = createContext<IMenuContext>({index: '0'})
/**
 * 为站点提供导航的菜单，支持横向 / 纵向与下拉子菜单。
 *
 * ```javascript
 * import { Menu } from 'comstorage'
 *
 * // 配合 Menu.Item、Menu.SubMenu
 * ```
 */
export const Menu: FC<MenuProps> = (props) => {
  const {
    className,
    mode = 'horizontal',
    style,
    children,
    defaultIndex = '0',
    onSelect,
    defaultOpenSubMenus = [],
  } = props
  const [ currentActive, setActive ] = useState(defaultIndex)
  const classes = classNames('comstorage-menu', className, {
    'menu-vertical': mode === 'vertical',
    'menu-horizontal': mode !== 'vertical',
  })
  const handleClick = (index: string) => {
    setActive(index)
    if(onSelect) {
      onSelect(index)
    }
  }
  const passedContext: IMenuContext = {
    index: currentActive ? currentActive : '0',
    onSelect: handleClick,
    mode,
    defaultOpenSubMenus,
  }
  const renderChildren = () => {
    return React.Children.map(children, (child, index) => {
      const childElement = child as React.FunctionComponentElement<MenuItemProps>
      const { displayName } = childElement.type
      if (displayName === 'MenuItem' || displayName === 'SubMenu') {
        return React.cloneElement(childElement, {
          index: index.toString()
        })
      } else {
        console.error("Warning: Menu has a child which is not a MenuItem component")
      }
    })
  }
  return (
    <ul className={classes} style={style} data-testid="test-menu">
      <MenuContext.Provider value={passedContext}>
        {renderChildren()}
      </MenuContext.Provider>
    </ul>
  )
}

export default Menu;