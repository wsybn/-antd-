import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Tabs from '.'

const lineExample = (
  <Tabs type="line" defaultIndex={0} onSelect={jest.fn()} data-testid="never">
    <Tabs.Item label="选项卡一">panel-a</Tabs.Item>
    <Tabs.Item label="选项卡二">panel-b</Tabs.Item>
  </Tabs>
)

describe('Tabs', () => {
  describe("line 模式", () => {
    it("根节点包含 comstorage-tabs、tabs-line，并渲染默认面板", () => {
      render(lineExample)
      const root = screen.getByTestId('comstorage-tabs')
      expect(root).toHaveClass('comstorage-tabs', 'tabs-line')
      expect(screen.getByText('panel-a')).toBeVisible()
      expect(screen.queryByText('panel-b')).not.toBeInTheDocument()
    })
    it("点击标签切换面板并触发 onSelect", () => {
      const onSelect = jest.fn()
      render(
        <Tabs type="line" defaultIndex={0} onSelect={onSelect}>
          <Tabs.Item label="选项卡一">panel-a</Tabs.Item>
          <Tabs.Item label="选项卡二">panel-b</Tabs.Item>
        </Tabs>
      )
      fireEvent.click(screen.getByRole('tab', { name: "选项卡二" }))
      expect(screen.getByText('panel-b')).toBeVisible()
      expect(onSelect).toHaveBeenCalledWith(1)
    })
  })

  describe("card 模式", () => {
    it("根节点包含 tabs-card", () => {
      render(
        <Tabs type="card" defaultIndex={0}>
          <Tabs.Item label="c1">x</Tabs.Item>
        </Tabs>
      )
      expect(screen.getByTestId('comstorage-tabs')).toHaveClass('tabs-card')
    })
    it("禁用项不可切换且不触发 onSelect", () => {
      const onSelect = jest.fn()
      render(
        <Tabs type="card" defaultIndex={0} onSelect={onSelect}>
          <Tabs.Item label="a">A</Tabs.Item>
          <Tabs.Item label="disabled" disabled>
            D
          </Tabs.Item>
        </Tabs>
      )
      fireEvent.click(screen.getByRole('tab', { name: 'disabled' }))
      expect(screen.getByText('A')).toBeVisible()
      expect(onSelect).not.toHaveBeenCalled()
    })
  })
})
