var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import { jsx as _jsx } from "react/jsx-runtime";
import { cloneElement, isValidElement, useRef } from 'react';
import { CSSTransition } from 'react-transition-group';
var Transition = function (props) {
    var children = props.children, classNames = props.classNames, animation = props.animation, wrapper = props.wrapper, _a = props.unmountOnExit, unmountOnExit = _a === void 0 ? true : _a, _b = props.appear, appear = _b === void 0 ? true : _b, 
    // 必须由组件内部绑定到真实 DOM；若从外部传入并随 ...rest 覆盖 CSSTransition，会导致 nodeRef 始终为 null，动画不生效
    _ignoredExternalNodeRef = props.nodeRef, restProps = __rest(props
    // react-transition-group 默认会回退到 findDOMNode，React 18/19 下会报错
    , ["children", "classNames", "animation", "wrapper", "unmountOnExit", "appear", "nodeRef"]);
    // react-transition-group 默认会回退到 findDOMNode，React 18/19 下会报错
    var nodeRef = useRef(null);
    var childNode = wrapper
        ? _jsx("div", { ref: function (el) { nodeRef.current = el; }, children: children })
        : (isValidElement(children)
            ? cloneElement(children, {
                ref: function (el) {
                    nodeRef.current = el;
                }
            })
            : _jsx("span", { ref: function (el) { nodeRef.current = el; }, children: children }));
    return (_jsx(CSSTransition, __assign({ nodeRef: nodeRef, classNames: classNames ? classNames : animation, unmountOnExit: unmountOnExit, appear: appear }, restProps, { children: childNode })));
};
export default Transition;
