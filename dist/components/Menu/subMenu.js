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
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useContext, useState, useRef, useEffect, } from 'react';
import { CSSTransition } from 'react-transition-group';
import classNames from 'classnames';
import { MenuContext } from './menu';
var SUBMENU_TRANSITION_MS = 200;
export function SubMenu(props) {
    var _a;
    var index = props.index, title = props.title, children = props.children, className = props.className, style = props.style;
    var context = useContext(MenuContext);
    var openedSubMenus = (_a = context.defaultOpenSubMenus) !== null && _a !== void 0 ? _a : [];
    var isVertical = context.mode === 'vertical';
    var _b = useState(function () {
        if (!isVertical || index === undefined)
            return false;
        return openedSubMenus.includes(index);
    }), menuOpen = _b[0], setMenuOpen = _b[1];
    var timerRef = useRef(undefined);
    var submenuListRef = useRef(null);
    useEffect(function () {
        return function () {
            if (timerRef.current)
                clearTimeout(timerRef.current);
        };
    }, []);
    var handleMouse = function (toggle) {
        if (isVertical)
            return;
        if (timerRef.current)
            clearTimeout(timerRef.current);
        if (toggle) {
            setMenuOpen(true);
        }
        else {
            timerRef.current = setTimeout(function () { return setMenuOpen(false); }, 300);
        }
    };
    var handleClick = function (e) {
        e.preventDefault();
        if (!isVertical)
            return;
        setMenuOpen(function (open) { return !open; });
    };
    var clickEvents = isVertical ? { onClick: handleClick } : {};
    var hoverEvents = {};
    if (!isVertical) {
        hoverEvents = {
            onMouseEnter: function () { return handleMouse(true); },
            onMouseLeave: function () { return handleMouse(false); },
        };
    }
    var isSubActive = false;
    if (index !== undefined && typeof context.index === 'string') {
        isSubActive = context.index.startsWith(String(index) + '-');
    }
    var classes = classNames('menu-item submenu-item', className, {
        'is-active': isSubActive,
        'is-opened': menuOpen,
        'is-vertical': isVertical,
    });
    var subClasses = classNames('comstorage-submenu');
    var renderChildren = function () {
        return React.Children.map(children, function (child, i) {
            var childElement = child;
            var displayName = childElement.type.displayName;
            if (displayName === 'MenuItem' && index !== undefined) {
                return React.cloneElement(childElement, {
                    index: String(index) + '-' + String(i),
                });
            }
            console.error('Warning: SubMenu has a child which is not a MenuItem component');
            return null;
        });
    };
    var submenuList = React.createElement('ul', { ref: submenuListRef, className: subClasses }, renderChildren());
    return (_jsxs("li", __assign({ className: classes, style: style }, clickEvents, hoverEvents, { children: [_jsxs("div", { className: "submenu-title", children: [title, _jsx("span", { className: "arrow-icon", children: '\u25BC' })] }), React.createElement(CSSTransition, {
                nodeRef: submenuListRef,
                in: menuOpen,
                timeout: SUBMENU_TRANSITION_MS,
                classNames: 'submenu',
                unmountOnExit: true,
                appear: false,
            }, submenuList)] })));
}
SubMenu.displayName = 'SubMenu';
export default SubMenu;
