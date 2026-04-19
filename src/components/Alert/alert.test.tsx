import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Alert from './alert';

describe('Alert', () => {
  it('默认渲染 default 类型并展示内容', () => {
    render(
      <Alert data-testid="alert-root">基础内容</Alert>
    );
    expect(screen.getByTestId('alert-root')).toHaveClass('alert', 'alert-default');
    expect(screen.getByText('基础内容')).toBeInTheDocument();
  });

  it.each([
    ['success', 'alert-success'],
    ['danger', 'alert-danger'],
    ['warning', 'alert-warning'],
  ] as const)('type=%s 时根节点包含对应类名', (type, expectedClass) => {
    render(
      <Alert type={type} data-testid="alert-root">
        内容
      </Alert>
    );
    expect(screen.getByTestId('alert-root')).toHaveClass(expectedClass);
  });

  it('同时渲染 title 与 children', () => {
    render(
      <Alert title="标题文案">
        描述文案
      </Alert>
    );
    expect(screen.getByText('标题文案')).toBeInTheDocument();
    expect(screen.getByText('描述文案')).toBeInTheDocument();
  });

  it('closable=false 时不渲染关闭按钮', () => {
    render(<Alert closable={false}>不可关闭</Alert>);
    expect(screen.queryByRole('button', { name: '关闭提示' })).not.toBeInTheDocument();
  });

  it('点击关闭后组件消失并触发 onClose', async () => {
    const onClose = jest.fn();
    render(
      <Alert onClose={onClose}>
        可关闭
      </Alert>
    );

    expect(screen.getByText('可关闭')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '关闭提示' }));
    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    });
    await waitFor(() => {
      expect(screen.queryByText('可关闭')).not.toBeInTheDocument();
    });
  });

  it('支持传入自定义 className', () => {
    render(
      <Alert className="my-alert" data-testid="alert-root">
        x
      </Alert>
    );
    expect(screen.getByTestId('alert-root')).toHaveClass('my-alert');
  });
});
