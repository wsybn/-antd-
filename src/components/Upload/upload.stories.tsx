import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-webpack5'
import { fn } from 'storybook/test'
import Upload, { type UploadProps } from './upload'
import Button from '../Button/button'
import Icon from '../Icon/icon'

const uploadDocs = "通过点击或拖拽上传文件。\n\n### 引用方式\n\n```javascript\nimport { Upload } from 'comstorage'\n```"

const checkFileSize = (file: File) => {
  if (Math.round(file.size / 1024) > 50) {
    window.alert("不能上传超过 50KB 的文件！")
    return false
  }
  return true
}

const meta = {
  title: 'Upload',
  component: Upload,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: uploadDocs,
      },
    },
  },
  args: {
    onSuccess: fn(),
    onError: fn(),
    onChange: fn(),
    onRemove: fn(),
    onProgress: fn(),
  },
  argTypes: {
    action: {
      control: { type: 'text' },
    },
    defaultFileList: {
      control: { type: 'object' },
    },
    beforeUpload: {
      control: false,
      table: { disable: true },
    },
    onProgress: {
      control: false,
      table: { disable: true },
    },
    onSuccess: {
      control: false,
      table: { disable: true },
    },
    onError: {
      control: false,
      table: { disable: true },
    },
    onChange: {
      control: false,
      table: { disable: true },
    },
    onRemove: {
      control: false,
      table: { disable: true },
    },
    headers: {
      control: { type: 'object' },
    },
    name: {
      control: { type: 'text' },
    },
    data: {
      control: { type: 'object' },
    },
    withCredentials: {
      control: { type: 'boolean' },
    },
    accept: {
      control: { type: 'text' },
    },
    multiple: {
      control: { type: 'boolean' },
    },
    drag: {
      control: { type: 'boolean' },
    },
  },
} satisfies Meta<typeof Upload>

export default meta
type Story = StoryObj<typeof meta>

export const UploadComponent: Story = {
  name: "基础上传",
  args: {
    action: 'https://jsonplaceholder.typicode.com/posts/',
  },
  render: (args: UploadProps) => (
    <Upload {...args}>
      <Button btnType="primary">
        <Icon icon="upload" style={{ marginRight: 6 }} />
        {"点击上传"}
      </Button>
    </Upload>
  ),
}

export const CheckFileSize: Story = {
  name: "上传前校验大小",
  args: {
    action: 'https://jsonplaceholder.typicode.com/posts/',
    beforeUpload: checkFileSize,
  },
  render: (args: UploadProps) => (
    <Upload {...args}>
      <Button btnType="primary">
        <Icon icon="upload" style={{ marginRight: 6 }} />
        {"最大 50KB"}
      </Button>
    </Upload>
  ),
}

export const DragUpload: Story = {
  name: "拖拽上传",
  args: {
    action: 'https://jsonplaceholder.typicode.com/posts/',
    drag: true,
  },
  render: (args: UploadProps) => (
    <Upload {...args}>
      <>
        <Icon icon="upload" size="5x" theme="secondary" />
        <br />
        {"点击或将文件拖到此区域上传"}
      </>
    </Upload>
  ),
}
