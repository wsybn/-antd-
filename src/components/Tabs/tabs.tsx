import React, { FC, useState, CSSProperties, ReactNode, isValidElement } from 'react'
import classNames from 'classnames'
import { TabItemProps } from './tabitem'

type TabPosition = 'line' | 'card';

export interface TabsProps {
  defaultIndex?: number;
  className?: string;
  style?: CSSProperties;
  onSelect?: (selectedIndex: number) => void;
  type?: TabPosition;
  children?: ReactNode;
}

interface ParsedTab {
  label: ReactNode
  disabled?: boolean
  className?: string
  panel: ReactNode
}

export const Tabs: FC<TabsProps> = (props) => {
  const {
    defaultIndex = 0,
    className,
    style,
    type = 'line',
    onSelect,
    children,
  } = props
  const items: ParsedTab[] = []
  React.Children.forEach(children, (child) => {
    if (!isValidElement(child)) return
    const t = child.type as { displayName?: string }
    if (t.displayName !== 'TabItem') {
      console.error('Warning: Tabs only accepts TabItem as direct child')
      return
    }
    const p = child.props as TabItemProps
    items.push({
      label: p.label,
      disabled: p.disabled,
      className: p.className,
      panel: p.children,
    })
  })

  const [activeIndex, setActiveIndex] = useState(defaultIndex)

  const handleSelect = (index: number) => {
    if (items[index]?.disabled) return
    setActiveIndex(index)
    onSelect?.(index)
  }

  return (
    <div
      className={classNames('comstorage-tabs', `tabs-${type}`, className)}
      style={style}
      data-testid="comstorage-tabs"
    >
      <div className="tabs-nav" role="tablist">
        {items.map((item, i) => (
          <div
            key={i}
            role="tab"
            aria-selected={activeIndex === i}
            className={classNames('tabs-tab', item.className, {
              'is-active': activeIndex === i,
              'is-disabled': item.disabled,
            })}
            onClick={() => handleSelect(i)}
          >
            {item.label}
          </div>
        ))}
      </div>
      <div className="tabs-content" role="tabpanel">
        {items[activeIndex]?.panel}
      </div>
    </div>
  )
}
export default Tabs