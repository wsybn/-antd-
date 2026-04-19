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
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import Icon from '../Icon';
import Transition from '../Transition';
import classNames from 'classnames';
var Alert = function (props) {
    var _a = props.type, type = _a === void 0 ? 'default' : _a, _b = props.closable, closable = _b === void 0 ? true : _b, onClose = props.onClose, title = props.title, children = props.children, className = props.className, restProps = __rest(props, ["type", "closable", "onClose", "title", "children", "className"]);
    var _c = React.useState(true), visible = _c[0], setVisible = _c[1];
    var nodeRef = React.useRef(null);
    var handleClose = function () {
        setVisible(false);
    };
    return (_jsx(Transition, { nodeRef: nodeRef, in: visible, animation: "zoom-in-top", timeout: 400, appear: false, unmountOnExit: true, onExited: function () {
            onClose === null || onClose === void 0 ? void 0 : onClose();
        }, children: _jsxs("div", __assign({ ref: nodeRef, className: classNames('alert', "alert-".concat(type), className) }, restProps, { children: [_jsxs("div", { className: "alert-content", children: [title && _jsx("div", { className: "alert-title", children: title }), children && _jsx("div", { className: "alert-desc", children: children })] }), closable && (_jsx("button", { type: "button", className: "alert-close", onClick: handleClose, "aria-label": "\u5173\u95ED\u63D0\u793A", children: _jsx(Icon, { icon: faTimes }) }))] })) }));
};
export default Alert;
