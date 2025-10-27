import AdminLayout from '../../layouts/AdminLayout.jsx';
import ClientsManagementComponent from '../../components/AdminUserManagement/ClientsManagementComponent.jsx';
import ArtistManagementComponent from '../../components/AdminUserManagement/ArtistManagementComponent.jsx';
import AllManagementComponent from '../../components/AdminUserManagement/AllManagementComponent.jsx';
import { useLocation } from 'react-router-dom';
import AdminManagementComponent from '../../components/AdminUserManagement/AdminManagementComponent.jsx';

const AdminUsersManagementView = () => {
	const location = useLocation();

	return (
		<AdminLayout>
			{location.pathname == '/admin/users/admins' && <AdminManagementComponent />}
			{location.pathname == '/admin/users/clients' && <ClientsManagementComponent />}
			{location.pathname == '/admin/users/artists' && <ArtistManagementComponent />}
			{location.pathname == '/admin/users' && <AllManagementComponent />}
		</AdminLayout>
	);
};

export default AdminUsersManagementView;
