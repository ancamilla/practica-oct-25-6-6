/* eslint-disable react/prop-types */
import AdminNavbarComponent from '../components/Navbar/AdminNavbarComponent.jsx';
import AdminSidebarComponent from '../components/Sidebar/AdminSidebarComponent.jsx';
const AdminLayout = ({ children }) => {
	return (
		<div className="min-h-screen bg-extraLight">
			<AdminNavbarComponent />
			<AdminSidebarComponent />
			<div className="px-1 lg:px-4 p-4 sm:ml-72">
				<div className="px-1 lg:px-4 p-4  mt-14">{children}</div>
			</div>
		</div>
	);
};

export default AdminLayout;
