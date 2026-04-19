import React, { FC, ReactNode, useContext, useEffect } from 'react'
import classNames from 'classnames'
import { FormContext } from './form'
import { CustomRule } from './useStore'
export type SomeRequired<T, K extends keyof T> = Required<Pick<T, K>> & Omit<T, K>
export interface FormItemProps {
  /** 字段名 */
  name: string
  /** 标签文案 */
  label?: string
  children?: ReactNode
  /** 子组件上受控值的属性名，如 checkbox 为 checked */
  valuePropName?: string
  /** 收集值的时机，如 onChange */
  trigger?: string
  /** 将事件转为字段值的函数 */
  getValueFromEvent?: (event: any) => any
  /** 校验规则（async-validator） */
  rules?: CustomRule[]
  /** 触发校验的时机，如 onBlur */
  validateTrigger?: string
}

export const FormItem: FC<FormItemProps> = (props) => {
  const {
    label,
    children,
    name,
    valuePropName = 'value',
    trigger = 'onChange',
    getValueFromEvent = (e: React.ChangeEvent<HTMLInputElement>) =>
      (e.target as HTMLInputElement).value,
    rules,
    validateTrigger = 'onBlur'
  } = props
  const { dispatch, fields, initialValues, validateField } = useContext(FormContext)
  const rowClass = classNames('comstorage-row', {
    'comstorage-row-no-label': !label
  })
  const fieldInitialValue = (initialValues && initialValues[name]) || ''
  useEffect(() => {
    dispatch({
      type: 'addField',
      name,
      value: {
        label,
        name,
        value: fieldInitialValue,
        rules: rules || [],
        errors: [],
        isValid: true
      }
    })
  }, [dispatch, name, label, rules, fieldInitialValue])
  // 从 store 读取当前字段
  const fieldState = fields[name]
  const value = fieldState && fieldState.value
  const errors = fieldState && fieldState.errors
  const isRequired = rules?.some(rule => (typeof rule !== 'function') && rule.required)
  const hasError = errors && errors.length > 0
  const labelClass = classNames({
    'comstorage-form-item-required': isRequired
  })
  const itemClass = classNames('comstorage-form-item-control', {
    'comstorage-form-item-has-error': hasError
  })
  const onValueUpdate = (e:any) => {
    const value = getValueFromEvent(e)
    console.log('new value', value)
    dispatch({ type: 'updateValue', name, value })
  }
  const onValueValidate = async () => {
    await validateField(name)
  }
  // 组装受控属性（value、onChange 等）
  const controlProps: Record<string, any> = {}
  controlProps[valuePropName] = value
  controlProps[trigger] = onValueUpdate
  if (rules) {
    controlProps[validateTrigger] = onValueValidate
  }
  // 只处理第一个子节点
  const childList = React.Children.toArray(children)
  if (childList.length === 0) {
    console.error('No child element found in Form.Item, please provide one form component')
  }
  if (childList.length > 1) {
    console.warn('Only support one child element in Form.Item, others will be omitted')
  }
  if (!React.isValidElement(childList[0])) {
    console.error('Child component is not a valid React Element')
  }
  const child = childList[0] as React.ReactElement
  // 通过 cloneElement 合并受控属性
  const returnChildNode = React.cloneElement(child, {
    ...(child.props as Record<string, unknown>),
    ...controlProps
  })
  return (
    <div className={rowClass}>
      { label &&
        <div className='comstorage-form-item-label'>
          <label title={label} className={labelClass}>
            {label}
          </label>
        </div>
      }
      <div className='comstorage-form-item'>
        <div className={itemClass}>
          {returnChildNode}
        </div>
        { hasError && 
          <div className='comstorage-form-item-explain'>
            <span>{errors[0].message}</span>
          </div>
        }
      </div>
    </div>
  )
}

export default FormItem
