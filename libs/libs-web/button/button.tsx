import { classNames } from '../../libs-utils';
import { MouseEventHandler, ReactNode } from 'react';

export type ButtonProps = {
  type?: 'button' | 'submit' | 'reset' | undefined;
  disabled?: boolean;
  expanded?: boolean;
  extraClasses?: string;
  children?: ReactNode | ReactNode[];
  variant?:
    | 'default'
    | 'primary'
    | 'danger'
    | 'outlined'
    | 'blocked'
    | 'outlined-secondary';
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
};

export function Button(props: ButtonProps) {
  const {
    variant = 'default',
    extraClasses = '',
    disabled = false,
    children,
    onClick,
    type,
  } = props;

  function resolveClasses() {
    switch (variant) {
      case 'primary':
        return `text-white stroke-white bg-primary-normal border-primary-normal hover:bg-blue-600 active:bg-primary-normal active:border-primary-normal`;
      case 'outlined':
        return 'text-primary-normal border-primary-normal bg-white hover:bg-blue-50 active:bg-primary-alpha active:text-primary-normal';
      case 'blocked':
        return 'text-white bg-gray-300 hover:bg-primary-normal active:bg-primary-normal';
      case 'danger':
        return 'text-white stroke-white bg-red-600 border-red-600 hover:bg-red-700 hover:border-red-700 active:bg-red-800 active:border-red-800';
      case 'outlined-secondary':
        return 'text-primary-normal border-primary-normal bg-white hover:bg-blue-50 active:bg-blue-100 outline-none';
      default:
        return 'text-grey-900 stroke-grey-900 bg-white hover:bg-grey-100 border-grey-300 active:bg-grey-100';
    }
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classNames(
        'text-sm 2xl:text-base font-medium py-2 flex gap-2.5 rounded-md border transition-all shadow-sm items-center disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed disabled:stroke-gray-600 disabled:border-gray-50 disabled:shadow-none',
        resolveClasses(),
        extraClasses
      )}
    >
      {children}
    </button>
  );
}
