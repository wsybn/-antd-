import React, {
  useContext,
  useState,
  useRef,
  useEffect,
  ReactNode,
  CSSProperties,
} from 'react'
import { CSSTransition } from 'react-transition-group'
import classNames from 'classnames'
import { MenuContext } from './menu'
import { MenuItemProps } from './menuItem'

const SUBMENU_TRANSITION_MS = 200

export interface SubMenuProps {
  index?: string
  title: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function SubMenu(props: SubMenuProps) {
  const { index, title, children, className, style } = props
  const context = useContext(MenuContext)
  const openedSubMenus = context.defaultOpenSubMenus ?? []
  const isVertical = context.mode === 'vertical'
  const [menuOpen, setMenuOpen] = useState(() => {
    if (!isVertical || index === undefined) return false
    return openedSubMenus.includes(index)
  })
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const submenuListRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleMouse = (toggle: boolean) => {
    if (isVertical) return
    if (timerRef.current) clearTimeout(timerRef.current)
    if (toggle) {
      setMenuOpen(true)
    } else {
      timerRef.current = setTimeout(() => setMenuOpen(false), 300)
    }
  }

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isVertical) return
    setMenuOpen((open) => !open)
  }

  const clickEvents = isVertical ? { onClick: handleClick } : {}
  let hoverEvents: {
    onMouseEnter?: () => void
    onMouseLeave?: () => void
  } = {}
  if (!isVertical) {
    hoverEvents = {
      onMouseEnter: () => handleMouse(true),
      onMouseLeave: () => handleMouse(false),
    }
  }

  let isSubActive = false
  if (index !== undefined && typeof context.index === 'string') {
    isSubActive = context.index.startsWith(String(index) + '-')
  }

  const classes = classNames('menu-item submenu-item', className, {
    'is-active': isSubActive,
    'is-opened': menuOpen,
    'is-vertical': isVertical,
  })

  const subClasses = classNames('comstorage-submenu')

  const renderChildren = () =>
    React.Children.map(children, (child, i) => {
      const childElement = child as React.FunctionComponentElement<MenuItemProps>
      const { displayName } = childElement.type
      if (displayName === 'MenuItem' && index !== undefined) {
        return React.cloneElement(childElement, {
          index: String(index) + '-' + String(i),
        })
      }
      console.error(
        'Warning: SubMenu has a child which is not a MenuItem component'
      )
      return null
    })

  const submenuList = React.createElement(
    'ul',
    { ref: submenuListRef, className: subClasses },
    renderChildren()
  )

  return (
    <li className={classes} style={style} {...clickEvents} {...hoverEvents}>
      <div className="submenu-title">
        {title}
        <span className="arrow-icon">{'\u25BC'}</span>
      </div>
      {React.createElement(
        CSSTransition,
        {
          nodeRef: submenuListRef,
          in: menuOpen,
          timeout: SUBMENU_TRANSITION_MS,
          classNames: 'submenu',
          unmountOnExit: true,
          appear: false,
        },
        submenuList
      )}
    </li>
  )
}

SubMenu.displayName = 'SubMenu'

export default SubMenu
