import { useEffect, useState } from 'react';
import RouterElement from '../Elements/RouterElement.jsx';
import { useLocation } from 'react-router-dom';

const ClientSidebarComponent = () => {
	const [setIsUserManagementOpen] = useState(false);

	const location = useLocation();

	useEffect(() => {
		if (location.pathname == '/admin/users/admins' || location.pathname == '/admin/users/clients') {
			setIsUserManagementOpen(true);
		}
		if (location.pathname == '/admin/users/admins' || location.pathname == '/admin/users/clients') {
			setIsUserManagementOpen(true);
		}
	});

	const selected =
		'flex items-center w-full cursor-pointer p-2 bg-primaryDark text-white transition duration-75 rounded-lg group hover:bg-primaryDark ';
	const noSelected =
		'flex items-center w-full cursor-pointer p-2 text-dark transition duration-75 rounded-lg group hover:bg-light ';

	// const selectedSub =
	// 	'flex items-center my-2 cursor-pointer p-2 bg-primaryDark text-white transition duration-75 rounded-lg ml-8 group hover:bg-primaryDark ';

	// const noSelectedSub =
	// 	'flex items-center my-2 cursor-pointer p-2 text-dark transition duration-75 rounded-lg group ml-8 hover:bg-light ';

	return (
		<aside
			id="logo-sidebar"
			className="fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform -translate-x-full bg-white border-r border-extraLight sm:translate-x-0 dark:bg-light dark:border-medium shadow-lg"
			aria-label="Sidebar"
		>
			<div className="h-full px-3 pb-4 bg-white dark:bg-light">
				<p className="text-[12px] mb-2 pl-2 text-medium font-bold">GESTIÓN INTERNA</p>
				<ul className="space-y-2 font-medium">
					<RouterElement
						url="/dashboard"
						classes={`${location.pathname == '/dashboard' ? selected : noSelected}`}
					>
						<p>Dashboard</p>
					</RouterElement>

					<RouterElement
						url="/own-requirements"
						classes={`${location.pathname == '/own-requirements' ? selected : noSelected}`}
					>
						<p>Mis Requerimientos</p>
					</RouterElement>
					<RouterElement
						url="/my-payments"
						classes={`${location.pathname == '/my-payments' ? selected : noSelected}`}
					>
						<p>Mis Pagos</p>
					</RouterElement>
				</ul>
			</div>
		</aside>
	);
};

export default ClientSidebarComponent;
