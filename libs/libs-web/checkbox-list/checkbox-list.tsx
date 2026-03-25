import {DetailedHTMLProps, InputHTMLAttributes, ReactNode} from 'react';

export type multiCheckboxProps = {
    label?: ReactNode;
    labelClasses?: string;
    extraClasses?: string;
} & DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;

export function CheckboxList({
                                 id,
                                 label,
                                 labelClasses = '',
                                 extraClasses = '',
                                 ...otherProps
                             }: multiCheckboxProps) {
    return (
        <div className={`flex items-center ${extraClasses}`}>
            <div className="flex h-6 items-center">
                <input
                    id={id}
                    type="checkbox"
                    className="h-4 w-4 rounded-sm border border-grey-200 bg-transparent"
                    {...otherProps}
                    checked={
                        Array.isArray(otherProps.value)
                            ? otherProps.value.includes(id)
                            : false
                    }
                    value={id}
                />
            </div>

            {label && (
                <div className="ml-2.5">
                    <label
                        htmlFor={id}
                        className={`font-montserrat font-normal text-sm lg:text-base text-grey-500 ${labelClasses}`}
                    >
                        {label}
                    </label>
                </div>
            )}
        </div>
    );
}
