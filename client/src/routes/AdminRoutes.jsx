import { Navigate, Outlet } from 'react-router-dom';
import { verifyUserLogin } from '../services/AuthServices.js';

const AdminRoutes = () => {
	const { isAuth, roleId, onBoardingComplete } = verifyUserLogin();

	if (isAuth && !roleId && !onBoardingComplete) {
		return <Navigate to={'/onboarding'} />;
	}
	return isAuth && roleId == 1 ? <Outlet /> : <Navigate to={'/login'} />;
};

export default AdminRoutes;
