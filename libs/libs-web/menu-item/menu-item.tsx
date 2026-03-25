import {Menu} from "@headlessui/react";

type MenuItemProps = {
    Icon: any
    title: string
    onClick: () => void
}

export function MenuItem({Icon, title, onClick}: MenuItemProps) {
    return (
        <Menu.Item key={title}>
            {({active}) => (
                <button
                    className={`${
                        active ? 'bg-primary-normal text-white' : 'text-gray-900'
                    } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                    onClick={onClick}
                >
                    {active ? (
                        <Icon
                            className="mr-2 h-5 w-5"
                            aria-hidden="true"
                        />
                    ) : (
                        <Icon
                            className="mr-2 h-5 w-5"
                            aria-hidden="true"
                        />
                    )}
                    {title}
                </button>
            )}
        </Menu.Item>
    );
}

