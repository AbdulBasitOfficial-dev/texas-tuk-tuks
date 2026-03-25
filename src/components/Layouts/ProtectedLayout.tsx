import {Navigate, Outlet} from 'react-router-dom';
import {useAuth} from '../../hooks/useAuth.ts';
import FullscreenLoader from '../Loaders/FullScreenLoader';
import {Navbar} from "../Navbar/Navbar.tsx";

export default function ProtectedLayout() {
    const {user, loading} = useAuth();
    if (loading) {
        return <FullscreenLoader/>;
    }

    if (!user) {
        return <Navigate to={`/login`}/>;
    }



    return (
        <div>
            <Navbar/>
            <Outlet/>
        </div>
    );
}
