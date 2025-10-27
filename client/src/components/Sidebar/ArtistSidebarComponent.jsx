import { useEffect, useState } from 'react';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';
import RouterElement from '../Elements/RouterElement.jsx';
import { useLocation } from 'react-router-dom';

const ArtistSidebarComponent = () => {
	const [setIsUserManagementOpen] = useState(false);
	const [isArtManagementOpen, setIsArtManagementOpen] = useState(false);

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
		'flex items-center w-full p-2 cursor-pointer bg-black text-white transition duration-75 rounded-lg group hover:bg-dark dark:text-white dark:hover:bg-dark';
	const noSelected =
		'flex items-center w-full p-2 cursor-pointer text-dark transition duration-75 rounded-lg group hover:bg-light dark:text-white dark:hover:bg-dark';

	const selectedSub =
		'flex items-center my-2 p-2 cursor-pointer bg-black text-white transition duration-75 rounded-lg ml-10 group hover:bg-dark dark:text-white dark:hover:bg-dark';
	const noSelectedSub =
		'flex items-center my-2 p-2 cursor-pointer text-dark transition duration-75 rounded-lg group ml-10 hover:bg-light dark:text-white dark:hover:bg-dark';

	return (
		<aside
			id="logo-sidebar"
			className="fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform -translate-x-full bg-white border-r border-light sm:translate-x-0 dark:bg-dark dark:border-dark"
			aria-label="Sidebar"
		>
			<div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-dark">
				<ul className="space-y-2 font-medium">
					<RouterElement
						url="/admin/dashboard"
						classes={`${location.pathname == '/admin/dashboard' ? selected : noSelected}`}
					>
						<p>Dashboard</p>
					</RouterElement>

					{/* Gestión de arte */}
					<li>
						<button
							type="button"
							onClick={() => setIsArtManagementOpen(!isArtManagementOpen)}
							className="flex items-center w-full p-2 text-base text-dark transition duration-75 rounded-lg group hover:bg-light dark:text-white dark:hover:bg-dark"
						>
							<span className="flex-1 text-left rtl:text-right whitespace-nowrap">
								Gestión de arte
							</span>
							{!isArtManagementOpen ? <MdOutlineKeyboardArrowDown /> : <MdOutlineKeyboardArrowUp />}
						</button>
						{isArtManagementOpen && (
							<ul className="py-2">
								<li
									className={`${
										location.pathname == '/admin/art/categories' ? selectedSub : noSelectedSub
									}`}
								>
									<RouterElement url="/admin/art/categories">
										<p>Categoría</p>
									</RouterElement>
								</li>
								<li
									className={`${
										location.pathname == '/admin/art/all' ? selectedSub : noSelectedSub
									}`}
								>
									<RouterElement url="/admin/art/all">
										<p>Ver todos</p>
									</RouterElement>
								</li>
							</ul>
						)}
					</li>

					<li
						className={`${
							location.pathname == '/admin/general/statistics' ? selected : noSelected
						}`}
					>
						<RouterElement url="/admin/general/statistics">
							<p>Estadísticas Generales</p>
						</RouterElement>
					</li>
				</ul>
			</div>
		</aside>
	);
};

export default ArtistSidebarComponent;
