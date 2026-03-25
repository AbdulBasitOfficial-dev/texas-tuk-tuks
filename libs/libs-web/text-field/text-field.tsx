import { DetailedHTMLProps, InputHTMLAttributes } from 'react';
import { classNames } from '../../libs-utils';

export type PasswordFieldProps = {
  label?: string;
  error?: string;
  showError?: boolean;
  variant?: 'default' | 'auth';
} & DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;

export function TextField({
  id,
  label,
  error,
  showError = false,
  ...otherProps
}: PasswordFieldProps) {
  const className =
    'block w-full rounded lg:rounded-md border p-2 lg:p-3 2xl:p-4 shadow-sm placeholder:text-gray-300 p-sm border-grey-200 outline-none';

  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className={classNames(
            'font-montserrat text-sm font-medium lg:text-base lg:font-semibold block text-black-900 mb-1 lg:mb-1.5 2xl:mb-2.5'
          )}
        >
          {label}
          {otherProps.required && (
            <span className="text-orange-600 ml-1">*</span>
          )}
        </label>
      )}
      <input id={id} {...otherProps} className={className} />
      {showError && Boolean(error) && (
        <span className="text-red-600 font-montserrat text-xs 2xl:text-sm font-light 2xl:font-normal">
          {error}
        </span>
      )}
    </div>
  );
}

export default TextField;
