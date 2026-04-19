import { ReactNode } from 'react';
import { CSSTransitionProps } from 'react-transition-group/CSSTransition';
type AnimationName = 'zoom-in-top' | 'zoom-in-left' | 'zoom-in-bottom' | 'zoom-in-right';
type TransitionProps = CSSTransitionProps<HTMLElement> & {
    animation?: AnimationName;
    wrapper?: boolean;
    children?: ReactNode;
};
declare const Transition: (props: TransitionProps) => import("react/jsx-runtime").JSX.Element;
export default Transition;
//# sourceMappingURL=transition.d.ts.map