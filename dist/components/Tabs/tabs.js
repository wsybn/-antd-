import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, isValidElement } from 'react';
import classNames from 'classnames';
export var Tabs = function (props) {
    var _a;
    var _b = props.defaultIndex, defaultIndex = _b === void 0 ? 0 : _b, className = props.className, style = props.style, _c = props.type, type = _c === void 0 ? 'line' : _c, onSelect = props.onSelect, children = props.children;
    var items = [];
    React.Children.forEach(children, function (child) {
        if (!isValidElement(child))
            return;
        var t = child.type;
        if (t.displayName !== 'TabItem') {
            console.error('Warning: Tabs only accepts TabItem as direct child');
            return;
        }
        var p = child.props;
        items.push({
            label: p.label,
            disabled: p.disabled,
            className: p.className,
            panel: p.children,
        });
    });
    var _d = useState(defaultIndex), activeIndex = _d[0], setActiveIndex = _d[1];
    var handleSelect = function (index) {
        var _a;
        if ((_a = items[index]) === null || _a === void 0 ? void 0 : _a.disabled)
            return;
        setActiveIndex(index);
        onSelect === null || onSelect === void 0 ? void 0 : onSelect(index);
    };
    return (_jsxs("div", { className: classNames('comstorage-tabs', "tabs-".concat(type), className), style: style, "data-testid": "comstorage-tabs", children: [_jsx("div", { className: "tabs-nav", role: "tablist", children: items.map(function (item, i) { return (_jsx("div", { role: "tab", "aria-selected": activeIndex === i, className: classNames('tabs-tab', item.className, {
                        'is-active': activeIndex === i,
                        'is-disabled': item.disabled,
                    }), onClick: function () { return handleSelect(i); }, children: item.label }, i)); }) }), _jsx("div", { className: "tabs-content", role: "tabpanel", children: (_a = items[activeIndex]) === null || _a === void 0 ? void 0 : _a.panel })] }));
};
export default Tabs;
