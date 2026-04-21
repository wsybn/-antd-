import React from 'react'
import { config } from 'react-transition-group'
import { render, fireEvent, waitFor, screen } from '@testing-library/react'
import { AutoComplete, AutoCompleteProps, DataSourceType } from '.'

config.disabled = true
jest.mock('../Icon/icon', () => {
  return (props: any) => {
    return <span onClick={props.onClick}>{props.icon}</span>
  }
})
const testArray = [
  {value: 'ab', number: 11},
  {value: 'abc', number: 1},
  {value: 'b', number: 4},
  {value: 'c', number: 15},
]
const renderOption = (item: DataSourceType) => {
  const itemWithNumber = item as DataSourceType<{ value: string; number: number }>
  return (
    <>name: {itemWithNumber.value}</>
  )
}
const testProps: AutoCompleteProps = {
  fetchSuggestions: (query) => {return testArray.filter(item => item.value.includes(query))},
  onSelect: jest.fn(),
  placeholder: 'auto-complete',
}
const testPropsWithCustomRender: AutoCompleteProps = {
  ...testProps,
  placeholder: 'auto-complete-2',
  renderOption
}

const setup = () => {
  render(<AutoComplete {...testProps}/>)
  return screen.getByPlaceholderText('auto-complete') as HTMLInputElement
}

describe('test AutoComplete component', () => {
  it('test basic AutoComplete behavior', async () => {
    const inputNode = setup()
    // input change
    fireEvent.change(inputNode, {target: { value: 'a'}})
    expect(await screen.findByText('ab')).toBeInTheDocument()
    expect(screen.getByText('abc')).toBeInTheDocument()
    //click the first item
    fireEvent.click(screen.getByText('ab'))
    expect(testProps.onSelect).toHaveBeenCalledWith({value: 'ab', number: 11})
    expect(screen.queryByText('ab')).not.toBeInTheDocument()
    //fill the input
    expect(inputNode.value).toBe('ab')
  })
  it('should provide keyboard support', async () => {
    const inputNode = setup()
    // input change
    fireEvent.change(inputNode, {target: { value: 'a'}})
    const firstResult = await screen.findByText('ab')
    const secondResult = screen.getByText('abc')

    // arrow down
    fireEvent.keyDown(inputNode, { keyCode: 40 })
    expect(firstResult).toHaveClass('is-active')
    //arrow down 
    fireEvent.keyDown(inputNode, { keyCode: 40 })
    expect(secondResult).toHaveClass('is-active')
    //arrow up
    fireEvent.keyDown(inputNode, { keyCode: 38 })
    expect(firstResult).toHaveClass('is-active')
    // press enter
    fireEvent.keyDown(inputNode, { keyCode: 13 })
    expect(testProps.onSelect).toHaveBeenCalledWith({value: 'ab', number: 11})
    expect(screen.queryByText('ab')).not.toBeInTheDocument()
  })
  it('click outside should hide the dropdown', async () => {
    const inputNode = setup()
    // input change
    fireEvent.change(inputNode, {target: { value: 'a'}})
    expect(await screen.findByText('ab')).toBeInTheDocument()
    fireEvent.click(document)
    expect(screen.queryByText('ab')).not.toBeInTheDocument()
  })
  it('renderOption should generate the right template', async () => {
    render(<AutoComplete {...testPropsWithCustomRender}/>)
    const inputNode = screen.getByPlaceholderText('auto-complete-2') as HTMLInputElement
    fireEvent.change(inputNode, {target: { value: 'a'}})
    expect(await screen.findByText('name: ab')).toBeInTheDocument()
  })
  it('async fetchSuggestions should works fine', async () => {
    const testPropsWithPromise: AutoCompleteProps = {
      ...testProps,
      fetchSuggestions: jest.fn((query) => { return Promise.resolve(testArray.filter(item => item.value.includes(query))) }),
      placeholder: 'auto-complete-3',
    }
    render(<AutoComplete {...testPropsWithPromise}/>)
    const inputNode = screen.getByPlaceholderText('auto-complete-3') as HTMLInputElement
    fireEvent.change(inputNode, {target: { value: 'a'}})
    await waitFor(() => expect(testPropsWithPromise.fetchSuggestions).toHaveBeenCalled())
    expect(await screen.findByText('ab')).toBeInTheDocument()
  })
})