import React from 'react'
import { render, fireEvent, screen } from '@testing-library/react'
import Select, { SelectOption } from './select'

const testOptions: SelectOption[] = [
  { label: 'nihao', value: 'nihao' },
  { label: 'nihao2', value: 'nihao2' },
  { label: 'disabled', value: 'disabled', disabled: true },
  { label: '10086', value: 10086 }
]

describe('test Select component', () => {
  it('should render single mode and select option correctly', () => {
    const onChange = jest.fn()
    const onVisibleChange = jest.fn()
    render(
      <Select
        options={testOptions}
        placeholder="请选择"
        onChange={onChange}
        onVisibleChange={onVisibleChange}
      />
    )
    const inputNode = screen.getByPlaceholderText('请选择') as HTMLInputElement

    expect(inputNode).toBeInTheDocument()
    expect(inputNode.value).toBe('')

    fireEvent.click(screen.getByText('\u25bc'))
    expect(screen.getByText('nihao')).toBeInTheDocument()
    expect(onVisibleChange).toHaveBeenCalledWith(true)

    fireEvent.click(screen.getByText('nihao2'))
    expect(onChange).toHaveBeenCalledWith('nihao2')
    expect(onVisibleChange).toHaveBeenLastCalledWith(false)
    expect(inputNode.value).toBe('nihao2')
  })

  it('should support multiple mode toggle and remove tag', () => {
    const onChange = jest.fn()
    render(
      <Select
        options={testOptions}
        mode="multiple"
        placeholder="请选择多个"
        defaultValue={['nihao']}
        onChange={onChange}
      />
    )

    fireEvent.click(screen.getByText('\u25bc'))

    let optionItems = screen.getAllByRole('listitem')
    fireEvent.click(optionItems[1] as HTMLElement)
    expect(onChange).toHaveBeenLastCalledWith(['nihao', 'nihao2'])

    optionItems = screen.getAllByRole('listitem')
    fireEvent.click(optionItems[0] as HTMLElement)
    expect(onChange).toHaveBeenLastCalledWith(['nihao2'])

    const removeBtn = screen.getByLabelText('remove-nihao2')
    fireEvent.click(removeBtn)
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('should not select disabled option', () => {
    const onChange = jest.fn()
    render(<Select options={testOptions} onChange={onChange} />)

    fireEvent.click(screen.getByText('\u25bc'))
    fireEvent.click(screen.getByText('disabled'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('click outside should close dropdown', () => {
    const onVisibleChange = jest.fn()
    render(
      <Select options={testOptions} onVisibleChange={onVisibleChange} />
    )

    fireEvent.click(screen.getByText('\u25bc'))
    expect(screen.getByText('nihao')).toBeInTheDocument()

    fireEvent.mouseDown(document)
    expect(screen.queryByText('nihao')).not.toBeInTheDocument()
    expect(onVisibleChange).toHaveBeenLastCalledWith(false)
  })
})
