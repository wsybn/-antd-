import React, { ReactElement, ReactNode, cloneElement, isValidElement, useRef } from 'react'
import { CSSTransition } from 'react-transition-group'
import { CSSTransitionProps } from 'react-transition-group/CSSTransition'

type AnimationName = 'zoom-in-top' | 'zoom-in-left' | 'zoom-in-bottom' | 'zoom-in-right'

type TransitionProps = CSSTransitionProps<HTMLElement> & {
  animation?: AnimationName,
  wrapper?: boolean,
  children?: ReactNode
}

const Transition = (props: TransitionProps) => {
  const {
    children,
    classNames,
    animation,
    wrapper,
    unmountOnExit = true,
    appear = true,
    // 必须由组件内部绑定到真实 DOM；若从外部传入并随 ...rest 覆盖 CSSTransition，会导致 nodeRef 始终为 null，动画不生效
    nodeRef: _ignoredExternalNodeRef,
    ...restProps
  } = props

  // react-transition-group 默认会回退到 findDOMNode，React 18/19 下会报错
  const nodeRef = useRef<HTMLElement | null>(null)
  const childNode = wrapper
    ? <div ref={(el) => { nodeRef.current = el }}>{children}</div>
    : (
      isValidElement(children)
        ? cloneElement(children as ReactElement, {
          ref: (el: HTMLElement | null) => {
            nodeRef.current = el
          }
        } as any)
        : <span ref={(el) => { nodeRef.current = el as unknown as HTMLElement }}>{children}</span>
    )

  return (
    <CSSTransition
      nodeRef={nodeRef}
      classNames={classNames ? classNames : animation}
      unmountOnExit={unmountOnExit}
      appear={appear}
      {...restProps}
    >
      {childNode}
    </CSSTransition>
  )
}

export default Transition