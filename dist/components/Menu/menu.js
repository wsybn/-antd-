import { jsx as _jsx } from "react/jsx-runtime";
import React, { useState, createContext } from 'react';
import classNames from 'classnames';
export var MenuContext = createContext({ index: '0' });
/**
 * 为站点提供导航的菜单，支持横向 / 纵向与下拉子菜单。
 *
 * ```javascript
 * import { Menu } from 'comstorage'
 *
 * // 配合 Menu.Item、Menu.SubMenu
 * ```
 */
export var Menu = function (props) {
    var className = props.className, _a = props.mode, mode = _a === void 0 ? 'horizontal' : _a, style = props.style, children = props.children, _b = props.defaultIndex, defaultIndex = _b === void 0 ? '0' : _b, onSelect = props.onSelect, _c = props.defaultOpenSubMenus, defaultOpenSubMenus = _c === void 0 ? [] : _c;
    var _d = useState(defaultIndex), currentActive = _d[0], setActive = _d[1];
    var classes = classNames('comstorage-menu', className, {
        'menu-vertical': mode === 'vertical',
        'menu-horizontal': mode !== 'vertical',
    });
    var handleClick = function (index) {
        setActive(index);
        if (onSelect) {
            onSelect(index);
        }
    };
    var passedContext = {
        index: currentActive ? currentActive : '0',
        onSelect: handleClick,
        mode: mode,
        defaultOpenSubMenus: defaultOpenSubMenus,
    };
    var renderChildren = function () {
        return React.Children.map(children, function (child, index) {
            var childElement = child;
            var displayName = childElement.type.displayName;
            if (displayName === 'MenuItem' || displayName === 'SubMenu') {
                return React.cloneElement(childElement, {
                    index: index.toString()
                });
            }
            else {
                console.error("Warning: Menu has a child which is not a MenuItem component");
            }
        });
    };
    return (_jsx("ul", { className: classes, style: style, "data-testid": "test-menu", children: _jsx(MenuContext.Provider, { value: passedContext, children: renderChildren() }) }));
};
export default Menu;
