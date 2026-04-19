import React, { FC, useMemo, useRef, useState, useEffect } from 'react'
import classNames from 'classnames'

type SelectValue = string | number

export interface SelectOption{
  label:string;
  value: SelectValue;
  disabled?:boolean;
}

export interface SelectProps{
  options: SelectOption[]
  mode?: 'single' | 'multiple'
  placeholder?: string
  defaultValue?: SelectValue | SelectValue[]
  disabled?: boolean
  className?: string
  onChange?: (value: SelectValue | SelectValue[] | undefined) => void
  onVisibleChange?: (visible: boolean) => void
}

const useClickOutside = (
  ref: React.RefObject<HTMLElement | null>,
  handler: () => void
) => {
  useEffect(() => {
    const listener = (e: MouseEvent) => {
      if (!ref.current || ref.current.contains(e.target as Node)) return
      handler()
    }
    document.addEventListener('mousedown', listener)
    return () => document.removeEventListener('mousedown', listener)
  }, [ref, handler])
}

export const Select: FC<SelectProps> = ({
  options,
  mode = 'single',
  placeholder = '\u8bf7\u9009\u62e9',
  defaultValue,
  disabled = false,
  className,
  onChange,
  onVisibleChange
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const isMultiple = mode === 'multiple'
  const [visible, setVisible] = useState(false)
  const [singleValue, setSingleValue] = useState<SelectValue | undefined>(
    !isMultiple && !Array.isArray(defaultValue) ? defaultValue : undefined
  )
  const [multiValues, setMultiValues] = useState<SelectValue[]>(
    isMultiple && Array.isArray(defaultValue) ? defaultValue : []
  )
  const selectedLabel = useMemo(() => {
    if (!singleValue) return ''
    return options.find(item => item.value === singleValue)?.label ?? ''
  }, [singleValue, options])

  const setDropdownVisible = (nextVisible: boolean) => {
    setVisible(prev => {
      if (prev !== nextVisible) onVisibleChange?.(nextVisible)
      return nextVisible
    })
  }
  const toggleDropdown = () => {
    if (disabled) return
    setDropdownVisible(!visible)
  }
  const closeDropdown = () => setDropdownVisible(false)
  useClickOutside(wrapperRef, closeDropdown)
  const handleSelectSingle = (option: SelectOption) => {
    if (option.disabled) return
    if (singleValue !== option.value) {
      setSingleValue(option.value)
      onChange?.(option.value)
    }
    closeDropdown()
  }
  const handleToggleMultiple = (option: SelectOption) => {
    if (option.disabled) return
    setMultiValues(prev => {
      const exists = prev.includes(option.value)
      const next = exists ? prev.filter(v => v !== option.value) : [...prev, option.value]
      onChange?.(next)
      return next
    })
  }
  const removeTag = (value: SelectValue, e: React.MouseEvent) => {
    e.stopPropagation()
    setMultiValues(prev => {
      const next = prev.filter(v => v !== value)
      onChange?.(next)
      return next
    })
  }
  const isSelected = (value: SelectValue) => {
    return isMultiple ? multiValues.includes(value) : singleValue === value
  }
  const renderSelectorContent = () => {
    if (!isMultiple) {
      return (
        <input
          className="comstorage-select-input"
          readOnly
          value={selectedLabel}
          placeholder={placeholder}
        />
      )
    }
    if (multiValues.length === 0) {
      return <span className="comstorage-select-placeholder">{placeholder}</span>
    }
    return (
      <div className="comstorage-select-tags">
        {multiValues.map(value => {
          const label = options.find(item => item.value === value)?.label ?? value
          return (
            <span className="comstorage-select-tag" key={value}>
              <span>{label}</span>
              <button
                type="button"
                className="comstorage-select-tag-close"
                onClick={(e) => removeTag(value, e)}
                aria-label={`remove-${value}`}
              >
                x
              </button>
            </span>
          )
        })}
      </div>
    )
  }
  return (
    <div
      ref={wrapperRef}
      className={classNames('comstorage-select', className, {
        'is-disabled': disabled,
        'is-open': visible
      })}
    >
      <div className="comstorage-select-selector" onClick={toggleDropdown}>
        <div className="comstorage-select-selection-overflow">{renderSelectorContent()}</div>
        <span className="comstorage-select-arrow" aria-hidden>
          {'\u25bc'}
        </span>
      </div>
      {visible && (
        <ul className="comstorage-select-dropdown">
          {options.map(option => {
            const selected = isSelected(option.value)
            return (
              <li
                key={option.value}
                className={classNames('comstorage-select-option', {
                  'is-selected': selected,
                  'is-disabled': option.disabled
                })}
                onClick={() =>
                  isMultiple ? handleToggleMultiple(option) : handleSelectSingle(option)
                }
              >
                <span>{option.label}</span>
                {selected && (
                  <span className="comstorage-select-check">{'\u2713'}</span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
export default Select
