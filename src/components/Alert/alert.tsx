import * as React from 'react';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import Icon from '../Icon';
import Transition from '../Transition';
import classNames from 'classnames';

export type AlertType = 'success' | 'default' | 'danger' | 'warning';

type BaseAlertProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> & {
  type?: AlertType;
  closable?: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
}

export type AlertProps = BaseAlertProps;

const Alert: React.FC<AlertProps> = (props) => {
  const {
    type = 'default',
    closable = true,
    onClose,
    title,
    children,
    className,
    ...restProps
  } = props;

  const [visible, setVisible] = React.useState(true);
  const nodeRef = React.useRef<HTMLDivElement>(null);

  const handleClose = () => {
    setVisible(false);
  };

  return (
    <Transition
      nodeRef={nodeRef}
      in={visible}
      animation="zoom-in-top"
      timeout={400}
      appear={false}
      unmountOnExit
      onExited={() => {
        onClose?.();
      }}
    >
      <div
        ref={nodeRef}
        className={classNames('alert', `alert-${type}`, className)}
        {...restProps}
      >
        {/* 内容区域：标题 + 子元素 */}
        <div className="alert-content">
          {title && <div className="alert-title">{title}</div>}
          {children && <div className="alert-desc">{children}</div>}
        </div>
        {/* 关闭按钮：仅当 closable 为 true 时显示 */}
        {closable && (
          <button
            type="button"
            className="alert-close"
            onClick={handleClose}
            aria-label="关闭提示"
          >
            <Icon icon={faTimes} />
          </button>
        )}
      </div>
    </Transition>
  );
};

export default Alert;