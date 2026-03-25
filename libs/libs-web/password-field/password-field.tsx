import { DetailedHTMLProps, InputHTMLAttributes, useState } from 'react';
import { classNames } from '../../libs-utils';
import { EyeIcon } from '@heroicons/react/24/outline';

export type TextFieldProps = {
  label?: string;
  error?: string;
  showError?: boolean;
  variant?: 'default' | 'auth';
} & DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;

export function PasswordField({
  id,
  label,
  error,
  showError = false,
  variant = 'default',
  ...otherProps
}: TextFieldProps) {
  const className =
    'flex item-center w-full rounded lg:rounded-md border p-2 lg:p-3 2xl:p-4 shadow-sm placeholder:text-gray-300 p-sm border-grey-200 outline-none';

  const [showPassword, setShowPassword] = useState(false);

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
      <div className="relative">
        <input
          id={id}
          {...otherProps}
          type={showPassword ? 'text' : 'password'}
          className={className}
        />
        <div className="absolute h-full top-0 right-2 lg:right-3 xl:right-4 cursor-pointer flex items-center">
          <EyeIcon
            className={`${showPassword ? 'text-green-500' : 'text-gray-400'}`}
            width={20}
            onClick={() => setShowPassword(!showPassword)}
          />
        </div>
      </div>

      {showError && Boolean(error) && (
        <span className="text-red-600 font-montserrat text-xs 2xl:text-sm font-light 2xl:font-normal">
          {error}
        </span>
      )}
    </div>
  );
}
