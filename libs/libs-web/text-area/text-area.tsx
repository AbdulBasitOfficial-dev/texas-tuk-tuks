import { DetailedHTMLProps, TextareaHTMLAttributes } from 'react';
import { classNames } from '../../libs-utils';

export type TextAreaProps = {
  label?: string;
  error?: string;
  showError?: boolean;
} & DetailedHTMLProps<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
>;

export function TextArea({
  id,
  label,
  error,
  showError,
  ...otherProps
}: TextAreaProps) {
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
        </label>
      )}
      <textarea id={id} {...otherProps} className={className} rows={4} />
      {showError && Boolean(error) && (
        <span className="text-red-600 font-montserrat text-xs 2xl:text-sm font-light 2xl:font-normal">
          {error}
        </span>
      )}
    </div>
  );
}
