import React, { ReactElement, InputHTMLAttributes, ChangeEvent, forwardRef } from 'react'
import classNames from 'classnames'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import Icon from '../Icon/icon'

type InputSize = 'lg' | 'sm'
export interface InputProps extends Omit<InputHTMLAttributes<HTMLElement>, 'size' > {
  /** 是否禁用 */
  disabled?: boolean;
  /** 尺寸：lg | sm */
  size?: InputSize;
  /** 右侧图标 */
  icon?: IconProp;
  /** 前缀区域 */
  prepend?: string | ReactElement;
  /** 后缀区域 */
  append?: string | ReactElement;
  onChange? : (e: ChangeEvent<HTMLInputElement>) => void;
}

/**
 * 输入框：最基础的表单文本控件封装。
 *
 * ~~~js
 * import { Input } from 'comstorage'
 * ~~~
 *
 * 支持原生 input 的常见属性。
 */
export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    disabled,
    size,
    icon,
    prepend,
    append,
    style,
    ...restProps
  } = props
  const cnames = classNames('comstorage-input-wrapper', {
    [`input-size-${size}`]: size,
    'is-disabled': disabled,
    'input-group': prepend || append,
    'input-group-append': !!append,
    'input-group-prepend': !!prepend
  })
  const fixControlledValue = (value: any) => {
    if (typeof value === 'undefined' || value === null) {
      return ''
    }
    return value
  }
  if('value' in props) {
    delete restProps.defaultValue
    restProps.value = fixControlledValue(props.value)
  }
  return (
    <div className={cnames} style={style}>
      {prepend && <div className="comstorage-input-group-prepend">{prepend}</div>}
      {icon && (
        <div className="icon-wrapper" aria-hidden>
          <Icon icon={icon} />
        </div>
      )}
      <input
        ref={ref}
        className="comstorage-input-inner"
        disabled={disabled}
        {...restProps}
      />
      {append && <div className="comstorage-input-group-append">{append}</div>}
    </div>
  )
})

export default Input;