import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { storyHref } from './storyPath';
import './welcome.scss';
var COMPONENTS = [
    { title: 'Alert', exportName: 'Default', zh: '全局提示', en: 'Alert' },
    { title: 'AutoComplete', exportName: 'ASimpleComplete', zh: '自动完成', en: 'AutoComplete' },
    { title: 'Button', exportName: 'ADefault', zh: '按钮', en: 'Button' },
    { title: 'Form', exportName: 'ABasicForm', zh: '表单', en: 'Form' },
    { title: 'Icon', exportName: 'Default', zh: '图标', en: 'Icon' },
    { title: 'Input', exportName: 'Default', zh: '输入框', en: 'Input' },
    { title: 'Menu', exportName: 'Horizontal', zh: '导航菜单', en: 'Menu' },
    { title: 'Progress', exportName: 'Default', zh: '进度条', en: 'Progress' },
    { title: 'Select', exportName: 'ASingle', zh: '选择器', en: 'Select' },
    { title: 'Tabs', exportName: 'Line', zh: '标签页', en: 'Tabs' },
    { title: 'Transition', exportName: 'ZoomInTop', zh: '过渡动画', en: 'Transition' },
    { title: 'Upload', exportName: 'UploadComponent', zh: '上传', en: 'Upload' },
];
function StoryLink(props) {
    var title = props.title, exportName = props.exportName, label = props.label;
    return (_jsx("a", { className: "cs-welcome__link", href: storyHref(title, exportName), target: "_parent", rel: "noreferrer", children: label }));
}
export default function WelcomePage() {
    return (_jsxs("div", { className: "cs-welcome", children: [_jsxs("header", { className: "cs-welcome__hero", children: [_jsxs("h1", { className: "cs-welcome__title", children: [_jsx("span", { className: "cs-welcome__title-accent", children: "Comstorage" }), " \u7EC4\u4EF6\u5E93"] }), _jsxs("p", { className: "cs-welcome__subtitle", children: ["\u57FA\u4E8E React \u7684\u7EC4\u4EF6\u5F00\u53D1\u4E0E\u6587\u6863\u7AD9\u70B9\u3002\u4E0B\u65B9\u8868\u683C\u6C47\u603B\u5F53\u524D Storybook \u4E2D\u7684\u793A\u4F8B\u5165\u53E3\uFF1B\u5404\u7EC4\u4EF6\u8BE6\u60C5\u9875\u7684", ' ', _jsx("strong", { children: "Docs" }), " \u6807\u7B7E\u5185\u53EF\u67E5\u770B Props \u8BF4\u660E."] })] }), _jsxs("section", { className: "cs-welcome__section", "aria-labelledby": "guide-heading", children: [_jsx("h2", { id: "guide-heading", className: "cs-welcome__section-title", children: "\u4F7F\u7528\u8BF4\u660E" }), _jsxs("p", { className: "cs-welcome__hint", children: ["\u5DE6\u4FA7\u9009\u62E9\u7EC4\u4EF6 \u2192 \u5728 ", _jsx("strong", { children: "Canvas" }), " \u4E2D\u8C03\u8BD5\u4EA4\u4E92\uFF0C\u5728 ", _jsx("strong", { children: "Docs" }), " \u4E2D\u9605\u8BFB API \u4E0E\u7C7B\u578B\u8BF4\u660E\u3002Props \u8868\u683C\u652F\u6301\u300C\u5FC5\u586B\u4F18\u5148\u300D\u6392\u5E8F\uFF0C\u4E0E Controls \u9762\u677F\u4E00\u81F4\u3002"] })] }), _jsxs("section", { className: "cs-welcome__section", "aria-labelledby": "components-heading", children: [_jsx("h2", { id: "components-heading", className: "cs-welcome__section-title", children: "\u7EC4\u4EF6\u4E00\u89C8" }), _jsx("div", { className: "cs-welcome__table-wrap", children: _jsxs("table", { className: "cs-welcome__table", children: [_jsx("thead", { className: "cs-welcome__thead", children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "\u7EC4\u4EF6" }), _jsx("th", { scope: "col", children: "\u8BF4\u660E" }), _jsx("th", { scope: "col", children: "\u793A\u4F8B Story" })] }) }), _jsx("tbody", { className: "cs-welcome__tbody", children: COMPONENTS.map(function (row) { return (_jsxs("tr", { children: [_jsxs("td", { className: "cs-welcome__name", children: [row.zh, row.en ? (_jsxs("span", { className: "cs-welcome__desc", children: [' ', "/ ", row.en] })) : null] }), _jsxs("td", { className: "cs-welcome__desc", children: ["title: ", row.title] }), _jsx("td", { children: _jsx(StoryLink, { title: row.title, exportName: row.exportName, label: "\u6253\u5F00\u793A\u4F8B \u2192" }) })] }, "".concat(row.title, "-").concat(row.exportName))); }) })] }) })] }), _jsx("footer", { className: "cs-welcome__footer", children: "Comstorage \u00B7 Storybook \u00B7 \u6837\u5F0F\u53C2\u8003 Ant Design \u6587\u6863" })] }));
}
