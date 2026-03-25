import {Menu, Transition} from '@headlessui/react';
import React, {Fragment} from 'react';

type Option = {
    action?: () => void;
    title: string | JSX.Element;
};

type DropdownProps = {
    children: React.ReactNode;
    options: Option[];
};

export function Dropdown({ children, options }: DropdownProps) {
    return (
        <div className="font-montserrat">
            <Menu as="div" className="inline-block text-left">
                <div>
                    <Menu.Button>{children}</Menu.Button>
                </div>
                <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                >
                    <Menu.Items className="absolute z-10 right-0 mt-2 w-40 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg border focus:outline-none">
                        <div className="px-1 py-1">
                            {options.map((option, index) => {
                                return (
                                    <Menu.Item key={index}>
                                        {({ active }) => (
                                            <button
                                                onClick={() => option.action?.()}
                                                className={`${
                                                    active
                                                        ? 'bg-primary-normal text-white'
                                                        : 'bg-white text-black-900'
                                                } group flex w-full items-center rounded-md px-2 py-2 font-normal text-sm text-grey-500`}
                                            >
                                                {option.title}
                                            </button>
                                        )}
                                    </Menu.Item>
                                );
                            })}
                        </div>
                    </Menu.Items>
                </Transition>
            </Menu>
        </div>
    );
}
