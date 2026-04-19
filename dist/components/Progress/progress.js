import { jsx as _jsx } from "react/jsx-runtime";
var Progress = function (props) {
    var percent = props.percent, _a = props.strokeHeight, strokeHeight = _a === void 0 ? 15 : _a, _b = props.showText, showText = _b === void 0 ? true : _b, styles = props.styles, _c = props.theme, theme = _c === void 0 ? "primary" : _c;
    return (_jsx("div", { className: "comstorage-progress-bar", style: styles, children: _jsx("div", { className: "comstorage-progress-bar-outer", style: { height: "".concat(strokeHeight, "px") }, children: _jsx("div", { className: "comstorage-progress-bar-inner color-".concat(theme), style: { width: "".concat(percent, "%") }, children: showText && _jsx("span", { className: "inner-text", children: "".concat(percent, "%") }) }) }) }));
};
export default Progress;
