import * as React from 'react';
export type AlertType = 'success' | 'default' | 'danger' | 'warning';
type BaseAlertProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> & {
    type?: AlertType;
    closable?: boolean;
    onClose?: () => void;
    title?: React.ReactNode;
    children?: React.ReactNode;
};
export type AlertProps = BaseAlertProps;
declare const Alert: React.FC<AlertProps>;
export default Alert;
//# sourceMappingURL=alert.d.ts.map