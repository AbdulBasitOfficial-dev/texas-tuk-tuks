import {Link, Navigate, useLocation, useNavigate} from "react-router-dom";
import {auth} from "../../config/firebase.ts";
import {classNames, clearAccessToken} from "../../../libs/libs-utils";
import {Dropdown} from "../../../libs/libs-web";
import {ArrowLeftStartOnRectangleIcon, EllipsisVerticalIcon} from "@heroicons/react/24/outline";
import {useProfile} from "../../hooks/useProfile.ts";

const navigations = [
    {title: 'Products', to: '/dashboard'},
    {title: 'Sub Admins', to: '/sub-admins'},
]

export const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const {userProfile} = useProfile();
    const pathname = useLocation().pathname;

    function signOut() {
        auth.signOut().then(() => {
            clearAccessToken();
            navigate('/login');
        });
    }

    const canViewUsers = userProfile?.customClaims?.scopes?.includes('view-user')

    if (pathname.includes('/sub-admin') && !canViewUsers) {
        return <Navigate to={`/`}/>;
    }

    const options = [
        {
            action: () => signOut(),
            title: <span className="inline-flex gap-1"><ArrowLeftStartOnRectangleIcon
                className="w-5 h-5"/> Sign Out</span>,
        }
    ]


    const currentPath = location.pathname.split('/')[1];

    return (
        <nav className={'bg-primary-alpha px-12 py-4 flex items-center justify-between'}>
            <Link to={'/'}>
                <div className={'flex items-center'}>
                    <img src="https://carts-and-parts.com/wp-content/uploads/2020/05/CP-Logo.png" alt="logo"
                         className={'h-12 mr-2'}/>
                </div>
            </Link>
            <div
                className="flex items-center justify-between max-sm:p-5"
                aria-label="Navigations"
            >
                <div className="flex flex-1">
                    <div
                        className="flex xl:gap-x-3"
                    >
                        {navigations.map((item) => {
                            const isCurrent = currentPath === item.to.replace('/', '');
                            return (
                                <Link
                                    to={item.to}
                                    key={item.title}
                                    className={classNames(`px-3 py-2 text-base ${item.title === 'Sub Admins' && !canViewUsers ? 'hidden' : ''}`,
                                        isCurrent
                                            ? 'bg-white rounded-md font-semibold text-secondary-dark'
                                            : `font-medium text-primary-normal`
                                    )}
                                >
                                    {item.title}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
            <Dropdown options={options}>
                <EllipsisVerticalIcon className="w-5 h-5"/>
            </Dropdown>
        </nav>
    );
};