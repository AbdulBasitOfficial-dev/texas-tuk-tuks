import { DetailedHTMLProps, InputHTMLAttributes, ReactNode } from 'react';

export type CheckboxProps = {
  label?: ReactNode;
} & DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;

export function Checkbox({ id, label, ...otherProps }: CheckboxProps) {
  return (
    <div className="flex items-center">
      <div className="flex h-6 items-center">
        <input
          id={id}
          type="checkbox"
          className="h-5 w-5 rounded-sm border border-grey-200 bg-transparent"
          {...otherProps}
        />
      </div>

      {label && (
        <div className="ml-2.5">
          <label htmlFor={id} className="l-sm text-grey-500">
            {label}
          </label>
        </div>
      )}
    </div>
  );
}
