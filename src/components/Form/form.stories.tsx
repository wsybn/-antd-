import React, { useRef } from 'react'
import type { Meta } from '@storybook/react-webpack5'
import Form, { FormProps, IFormRef } from './form'
import Item from './formItem'
import Input from '../Input'
import Button from '../Button'
import Select from '../Select'
import { CustomRule } from './useStore'

const meta: Meta<typeof Form> = {
  title: 'Form',
  id: 'Form',
  component: Form,
  subcomponents: { Item },
  decorators: [
    (Story) => (
      <div style={{ width: '550px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
    },
  },
}

export default meta

const genderOptions = [
  { label: '男', value: 'male' },
  { label: '女', value: 'female' },
]

const confirmRules: CustomRule[] = [
  { type: 'string', required: true, min: 3, max: 8 },
  ({ getFieldValue }) => ({
    asyncValidator(rule, value) {
      console.log('the value', getFieldValue('password'))
      console.log(value)
      return new Promise((resolve, reject) => {
        if (value !== getFieldValue('password')) {
          reject('The two passwords that you entered do not match!')
        }
        setTimeout(() => {
          resolve()
        }, 1000)
      })
    },
  }),
]

export const ABasicForm = (args: FormProps) => {
  return (
    <Form {...args}>
      <Item label="用户名" name="name" rules={[{ type: 'string', required: true, min: 3 }]}>
        <Input />
      </Item>
      <Item label="密码" name="password" rules={[{ type: 'string', required: true, min: 3, max: 8 }]}>
        <Input type="password" />
      </Item>
      <div className="comstorage-form-submit-area">
        <Button type="submit" btnType="primary">
          提交
        </Button>
      </div>
    </Form>
  )
}

ABasicForm.storyName = '基础表单'

export const BRegForm = (args: FormProps) => {
  const initialValues = {
    agreement: false,
  }

  return (
    <Form {...args} initialValues={initialValues}>
      <Item label="邮箱" name="email" rules={[{ type: 'email', required: true }]}>
        <Input />
      </Item>
      <Item label="密码" name="password" rules={[{ type: 'string', required: true, min: 3, max: 8 }]}>
        <Input type="password" />
      </Item>
      <Item
        label="性别"
        name="gender"
        rules={[{ type: 'string', required: true }]}
        getValueFromEvent={(e) => e}
        valuePropName="defaultValue"
      >
        <Select placeholder="请选择" options={genderOptions} />
      </Item>
      <div className="agreement-section" style={{ display: 'flex', justifyContent: 'center' }}>
        <Item
          name="agreement"
          rules={[{ type: 'enum', enum: [true], message: '请先同意用户协议' }]}
          getValueFromEvent={(e) => e.target.checked}
          valuePropName="checked"
        >
          <input type="checkbox" />
        </Item>
        <span className="agree-text">
          我已阅读并同意<a href="/">用户协议</a>
        </span>
      </div>
      <div className="comstorage-form-submit-area">
        <Button type="submit" btnType="primary">
          注册
        </Button>
      </div>
    </Form>
  )
}

BRegForm.storyName = '注册表单（FormItem 与 Select）'

export const CFullForm = (args: FormProps) => {
  const ref = useRef<IFormRef | null>(null)
  const resetAll = () => {
    console.log('form ref', ref.current)
    console.log('get value', ref.current?.getFieldValue('username'))
    ref.current?.resetFields()
  }

  return (
    <Form initialValues={{ username: 'comstorage', agreement: false }} {...args} ref={ref}>
      {({ isValid, isSubmitting }) => (
        <>
          <Item label="用户名" name="username" rules={[{ type: 'email', required: true }]}>
            <Input />
          </Item>
          <Item label="密码" name="password" rules={[{ type: 'string', required: true, min: 3, max: 8 }]}>
            <Input type="password" />
          </Item>
          <Item label="确认密码" name="confirmPwd" rules={confirmRules}>
            <Input type="password" />
          </Item>
          <div className="agreement-section" style={{ display: 'flex', justifyContent: 'center' }}>
            <Item
              name="agreement"
              valuePropName="checked"
              getValueFromEvent={(e) => e.target.checked}
              rules={[{ type: 'enum', enum: [true], message: '请先同意用户协议' }]}
            >
              <input type="checkbox" />
            </Item>
            <span className="agree-text">
              我已阅读并同意<a href="/">用户协议</a>
            </span>
          </div>
          <div className="comstorage-form-submit-area">
            <Button type="submit" btnType="primary">
              {isSubmitting ? '提交中…' : '提交'} {isValid ? '（校验通过）' : '（请完善表单）'}
            </Button>
            <Button type="button" onClick={resetAll}>
              重置
            </Button>
          </div>
        </>
      )}
    </Form>
  )
}

CFullForm.storyName = '完整表单（render props 与 ref）'
