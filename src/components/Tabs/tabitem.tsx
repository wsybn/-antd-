import { FC, ReactNode } from 'react'

export interface TabItemProps {
  /** 标签展示，支持字符串、图标等 */
  label: ReactNode
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

const TabItem: FC<TabItemProps> = (props) => null

TabItem.displayName = 'TabItem'

export default TabItem