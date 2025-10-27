import { Navigate, Outlet } from 'react-router-dom';
import { verifyUserLogin } from '../services/AuthServices.js';

const PublicRoutes = () => {
	const { isAuth, roleId, onBoardingComplete } = verifyUserLogin();

	if (isAuth && !roleId && !onBoardingComplete) {
		return <Outlet />;
	}

	return !isAuth ? <Outlet /> : <Navigate to={'/'} />;
};

export default PublicRoutes;
