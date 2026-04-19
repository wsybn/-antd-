import { FC } from 'react';
type SelectValue = string | number;
export interface SelectOption {
    label: string;
    value: SelectValue;
    disabled?: boolean;
}
export interface SelectProps {
    options: SelectOption[];
    mode?: 'single' | 'multiple';
    placeholder?: string;
    defaultValue?: SelectValue | SelectValue[];
    disabled?: boolean;
    className?: string;
    onChange?: (value: SelectValue | SelectValue[] | undefined) => void;
    onVisibleChange?: (visible: boolean) => void;
}
export declare const Select: FC<SelectProps>;
export default Select;
//# sourceMappingURL=select.d.ts.map