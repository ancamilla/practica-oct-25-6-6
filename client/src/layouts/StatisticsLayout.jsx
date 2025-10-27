/* eslint-disable react/prop-types */
import RouterElement from '../components/Elements/RouterElement.jsx';

const StatisticsLayout = ({ children }) => {
	const NavLinkSelected =
		'flex text-center items-center text-sm mt-4 cursor-pointer px-2 py-2 border text-dark hover:text-primary border-dark hover:border-primary text-dark transition duration-75';

	return (
		<>
			<div className="grid grid-cols-1 w-full justify-between gap-2 items-center mb-4">
				{/* Boton a usuarios */}
				<div className="bg-white col-span-1  w-full flex flex-col text-center items-center justify-center px-12 py-6 rounded-md shadow-md ">
					<div className="flex items-center">
						<p className="uppercase font-semibold">Estadísticas de usuario</p>
					</div>
					<RouterElement url="/admin/statistics/users" classes={NavLinkSelected}>
						<p className="uppercase tracking-wider  text-sm  border-b-2 border-transparent  hover:border-b-2 ">
							ver estadísticas
						</p>
					</RouterElement>
				</div>
				{/* Boton a requerimientos */}
				<div className="bg-white col-span-1 w-full flex flex-col text-center items-center justify-center px-12 py-6 rounded-md shadow-md ">
					<div className="flex items-center">
						<p className="uppercase font-semibold">Estadísticas de requerimientos</p>
					</div>
					<RouterElement url="/admin/statistics/requirements" classes={NavLinkSelected}>
						<p className="uppercase tracking-wider  text-sm  border-b-2 border-transparent  hover:border-b-2 ">
							ver estadísticas
						</p>
					</RouterElement>
				</div>
				{/* Boton a matches */}
				<div className="bg-white col-span-1 w-full flex flex-col text-center items-center justify-center px-12 py-6 rounded-md shadow-md ">
					<div className="flex items-center">
						<p className="uppercase font-semibold">Estadísticas de Match</p>
					</div>
					<RouterElement url="/admin/statistics/matches" classes={NavLinkSelected}>
						<p className="uppercase tracking-wider  text-sm  border-b-2 border-transparent  hover:border-b-2 ">
							ver estadísticas
						</p>
					</RouterElement>
				</div>
			</div>
			{children}
		</>
	);
};

export default StatisticsLayout;
