import Select, { ActionMeta, SingleValue } from 'react-select';
import {
  CheckIcon,
  ChevronDownIcon,
  XMarkIcon,
} from '@heroicons/react/20/solid';
import { classNames } from '../../libs-utils';

export type SelectMenuProps = {
  id?: string;
  name?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  isObject?: boolean;
  placeholder?: string;
  showError?: boolean;
  value?: { label: string; value: string | boolean | number } | number | string;
  onBlur?: (value: string | object) => void;
  onChange?: (value: string | object) => void;
  options?: Array<{ label: string; value: string | boolean | number }>;
  extraClasses?: string;
  valueContainerClass?: string;
  required?: boolean;
  isMulti?: boolean;
};

export function SelectMenu(props: SelectMenuProps) {
  const {
    id,
    label,
    name,
    value,
    options,
    disabled = false,
    onChange,
    onBlur,
    placeholder,
    error,
    showError,
    isObject = false,
    required = false,
    extraClasses = '',
    valueContainerClass = '',
    isMulti = false,
  } = props;
  const className =
    'block w-full rounded lg:rounded-md border p-2 shadow-sm placeholder:text-gray-300 p-sm border-grey-200 outline-none';

  function resolveValue(value?: string | object | number) {
    if (typeof value === 'string' || typeof value === 'number') {
      return options?.filter((e) => e.value === value);
    }

    return value;
  }

  // eslint-disable-next-line
  function handleSubmit(value: SingleValue<any>, meta: ActionMeta<object>) {
    const selectedValue = isMulti ? (isObject ? value.value : value) : value.value;
    onChange?.({ target: { value: selectedValue, name: meta.name || value.name } });
  }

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
          {required && <span className="text-orange-600 ml-1">*</span>}
        </label>
      )}

      <Select
        inputId={id}
        isMulti={isMulti}
        name={name}
        onBlur={onBlur}
        unstyled={true}
        options={options}
        isDisabled={disabled}
        placeholder={placeholder}
        value={resolveValue(value)}
        onChange={handleSubmit}
        styles={{
          input: (baseStyles) => ({
            ...baseStyles,
            'input:focus': {
              boxShadow: 'none',
            },
          }),
        }}
        classNames={{
          placeholder: ({ isDisabled }) =>
            isDisabled ? 'text-grey-400' : 'text-grey-600',
          control: ({ isDisabled }) =>
            `${className} ${
              isDisabled ? '!bg-grey-500 !border-0 !ring-0 !shadow-none' : ''
            } ${extraClasses}`,
          menu: () => `${className} bg-white`,
          option: () => 'p-sm p-2.5 hover:bg-primary-normal hover:text-white',
          noOptionsMessage: () => 'p-sm p-2.5 text-grey-600',

          valueContainer: () => `p-sm text-grey-900 ${valueContainerClass}`,
        }}
        components={{
          Option: ({ data, isSelected, selectOption }) => (
            <div
              onClick={() => selectOption(data)}
              className={`flex hover:bg-primary-normal hover:text-white text-grey-900 relative cursor-default select-none py-2 pl-3 pr-4 ${
                isSelected ? 'l-sm' : 'p-sm'
              }`}
            >
              {
                // eslint-disable-next-line
                // @ts-ignore
                <span className="flex-grow">{data.label}</span>
              }
              {isSelected && (
                <CheckIcon className="h-4 w-4" aria-hidden="true" />
              )}
            </div>
          ),
          DropdownIndicator: () => (
            <ChevronDownIcon
              className="h-4 w-4 text-gray-400"
              aria-hidden="true"
            />
          ),
          ClearIndicator: ({ isFocused, clearValue }) =>
            isFocused && <XMarkIcon className="h-7" onClick={clearValue} />,
        }}
      />

      {showError && Boolean(error) && (
        <span className="text-red-600 font-montserrat text-xs 2xl:text-sm font-light 2xl:font-normal">
          {error}
        </span>
      )}
    </div>
  );
}
