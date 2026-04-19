var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useRef, useState, useEffect } from 'react';
import classNames from 'classnames';
var useClickOutside = function (ref, handler) {
    useEffect(function () {
        var listener = function (e) {
            if (!ref.current || ref.current.contains(e.target))
                return;
            handler();
        };
        document.addEventListener('mousedown', listener);
        return function () { return document.removeEventListener('mousedown', listener); };
    }, [ref, handler]);
};
export var Select = function (_a) {
    var options = _a.options, _b = _a.mode, mode = _b === void 0 ? 'single' : _b, _c = _a.placeholder, placeholder = _c === void 0 ? '\u8bf7\u9009\u62e9' : _c, defaultValue = _a.defaultValue, _d = _a.disabled, disabled = _d === void 0 ? false : _d, className = _a.className, onChange = _a.onChange, onVisibleChange = _a.onVisibleChange;
    var wrapperRef = useRef(null);
    var isMultiple = mode === 'multiple';
    var _e = useState(false), visible = _e[0], setVisible = _e[1];
    var _f = useState(!isMultiple && !Array.isArray(defaultValue) ? defaultValue : undefined), singleValue = _f[0], setSingleValue = _f[1];
    var _g = useState(isMultiple && Array.isArray(defaultValue) ? defaultValue : []), multiValues = _g[0], setMultiValues = _g[1];
    var selectedLabel = useMemo(function () {
        var _a, _b;
        if (!singleValue)
            return '';
        return (_b = (_a = options.find(function (item) { return item.value === singleValue; })) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : '';
    }, [singleValue, options]);
    var setDropdownVisible = function (nextVisible) {
        setVisible(function (prev) {
            if (prev !== nextVisible)
                onVisibleChange === null || onVisibleChange === void 0 ? void 0 : onVisibleChange(nextVisible);
            return nextVisible;
        });
    };
    var toggleDropdown = function () {
        if (disabled)
            return;
        setDropdownVisible(!visible);
    };
    var closeDropdown = function () { return setDropdownVisible(false); };
    useClickOutside(wrapperRef, closeDropdown);
    var handleSelectSingle = function (option) {
        if (option.disabled)
            return;
        if (singleValue !== option.value) {
            setSingleValue(option.value);
            onChange === null || onChange === void 0 ? void 0 : onChange(option.value);
        }
        closeDropdown();
    };
    var handleToggleMultiple = function (option) {
        if (option.disabled)
            return;
        setMultiValues(function (prev) {
            var exists = prev.includes(option.value);
            var next = exists ? prev.filter(function (v) { return v !== option.value; }) : __spreadArray(__spreadArray([], prev, true), [option.value], false);
            onChange === null || onChange === void 0 ? void 0 : onChange(next);
            return next;
        });
    };
    var removeTag = function (value, e) {
        e.stopPropagation();
        setMultiValues(function (prev) {
            var next = prev.filter(function (v) { return v !== value; });
            onChange === null || onChange === void 0 ? void 0 : onChange(next);
            return next;
        });
    };
    var isSelected = function (value) {
        return isMultiple ? multiValues.includes(value) : singleValue === value;
    };
    var renderSelectorContent = function () {
        if (!isMultiple) {
            return (_jsx("input", { className: "comstorage-select-input", readOnly: true, value: selectedLabel, placeholder: placeholder }));
        }
        if (multiValues.length === 0) {
            return _jsx("span", { className: "comstorage-select-placeholder", children: placeholder });
        }
        return (_jsx("div", { className: "comstorage-select-tags", children: multiValues.map(function (value) {
                var _a, _b;
                var label = (_b = (_a = options.find(function (item) { return item.value === value; })) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : value;
                return (_jsxs("span", { className: "comstorage-select-tag", children: [_jsx("span", { children: label }), _jsx("button", { type: "button", className: "comstorage-select-tag-close", onClick: function (e) { return removeTag(value, e); }, "aria-label": "remove-".concat(value), children: "x" })] }, value));
            }) }));
    };
    return (_jsxs("div", { ref: wrapperRef, className: classNames('comstorage-select', className, {
            'is-disabled': disabled,
            'is-open': visible
        }), children: [_jsxs("div", { className: "comstorage-select-selector", onClick: toggleDropdown, children: [_jsx("div", { className: "comstorage-select-selection-overflow", children: renderSelectorContent() }), _jsx("span", { className: "comstorage-select-arrow", "aria-hidden": true, children: '\u25bc' })] }), visible && (_jsx("ul", { className: "comstorage-select-dropdown", children: options.map(function (option) {
                    var selected = isSelected(option.value);
                    return (_jsxs("li", { className: classNames('comstorage-select-option', {
                            'is-selected': selected,
                            'is-disabled': option.disabled
                        }), onClick: function () {
                            return isMultiple ? handleToggleMultiple(option) : handleSelectSingle(option);
                        }, children: [_jsx("span", { children: option.label }), selected && (_jsx("span", { className: "comstorage-select-check", children: '\u2713' }))] }, option.value));
                }) }))] }));
};
export default Select;
