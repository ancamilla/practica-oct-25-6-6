/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import { useUser } from '../../context/userContext.jsx';
import MainLayout from '../../layouts/MainLayout.jsx';
import FilterSidebarComponent from '../../components/Elements/FilterSidebarComponent.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const RequirementsFinderView = () => {
	const { user } = useUser();
	const [isFiltersOpen, setIsFiltersOpen] = useState(false); // Estado para abrir/cerrar el menú de filtros
	const [requirements, setRequirements] = useState([]);
	const [requirementsToFilter, setRequirementsToFilter] = useState([]);
	const [selectedFilters, setSelectedFilters] = useState({
		serviceType: [],
		budget: { min: 1, max: '' },
		region: [],
		estimatedTime: { min: 1, max: '' } // Semanas
	});

	const navigate = useNavigate();

	useEffect(() => {
		fetchRequirement();
	}, []);

	const fetchRequirement = async () => {
		try {
			const { error, data, msg } = await axiosResponse({ url: '/requirements/all-visible' });
			if (!error) {
				const transformedData = data.map((requirement) => ({
					id: requirement.id,
					name: requirement.name,
					serviceType: requirement.services.name,
					budget: `$${requirement.budget.toLocaleString('es')} CLP`,
					budgetNumber: parseInt(requirement.budget, 10),
					region: requirement.regionName,
					awardDate: dayjs(requirement.awardDate).locale('es').format('D [de] MMMM [de] YYYY'),
					commune: requirement.communeName,
					estimatedTime: `${requirement.estimatedTime} semanas`,
					estimatedTimeNumber: parseInt(requirement.estimatedTime, 10)
					// actions: [(e) => handleOpenModal(e)]
				}));
				setRequirements(transformedData);
				setRequirementsToFilter(transformedData);
			} else {
				console.error(msg);
			}
		} catch (error) {
			console.error('Error al obtener artes y servicios:', error);
		}
	};

	const handleApplyFilters = (filters) => {
		setSelectedFilters(filters);
		setIsFiltersOpen(false);
		applyFiltersToRequirements(filters);
	};
	const handleClearFilters = () => {
		setSelectedFilters({
			serviceType: [],
			budget: { min: 1, max: '' },
			region: [],
			estimatedTime: { min: 1, max: '' }
		});
		setRequirementsToFilter(requirements);
		setIsFiltersOpen(true);
	};

	const applyFiltersToRequirements = (filters) => {
		const res = requirements.filter((requirement) => {
			const withinBudget =
				!filters.budget.max ||
				(parseInt(requirement.budgetNumber, 10) >= parseInt(filters.budget.min || 0, 10) &&
					parseInt(requirement.budgetNumber, 10) <= parseInt(filters.budget.max || Infinity, 10));

			const withinEstimatedTime =
				!filters.estimatedTime.max ||
				(parseInt(requirement.estimatedTimeNumber, 10) >= parseInt(filters.estimatedTime.min, 10) &&
					parseInt(requirement.estimatedTimeNumber, 10) <= parseInt(filters.estimatedTime.max, 10));

			const matchesRegion =
				filters.region.length === 0 || filters.region.includes(requirement.region);

			const matchesServiceType =
				filters.serviceType.length === 0 || filters.serviceType.includes(requirement.serviceType);

			return withinBudget && withinEstimatedTime && matchesRegion && matchesServiceType;
		});

		// Si no hay filtros aplicados, devuelve todos los resultados
		if (
			res.length === 0 &&
			filters.region.length === 0 &&
			filters.serviceType.length === 0 &&
			(!filters.budget.min || filters.budget.min === 100) &&
			(!filters.budget.max || filters.budget.max === 1500) &&
			(!filters.estimatedTime.min || filters.estimatedTime.min === 1) &&
			(!filters.estimatedTime.max || filters.estimatedTime.max === 52)
		) {
			setRequirementsToFilter(requirements);
		} else {
			setRequirementsToFilter(res);
		}
	};

	const columns = [
		{ header: 'Requerimiento', accessor: 'name', sortable: true, align: 'left' },
		{ header: 'Tipo de Servicio', accessor: 'serviceType', sortable: true, align: 'center' },
		{ header: 'Presupuesto', accessor: 'budget', sortable: true, align: 'center' },
		{ header: 'Región', accessor: 'region', sortable: true, align: 'center' },
		{ header: 'Comuna', accessor: 'commune', sortable: true, align: 'center' },
		{ header: 'Plazo de ejecucion', accessor: 'estimatedTime', sortable: true, align: 'center' },
		{ header: 'Fecha de adjudicación', accessor: 'awardDate', sortable: true, align: 'center' },

		{
			header: 'Acciones',
			accessor: 'actions',
			buttons: ['Ver Detalles'],
			sortable: true,
			align: 'right' // Nombres de los botones
		}
	];

	const handleRedirect = (id) => {
		navigate(`/view-requirement/${id}`);
	};

	const breadcrumbs = [
		{
			label: `${user ? 'Dashboard' : 'Inicio'}`,
			href: `${
				user
					? user?.roleId == 1
						? '/admin/dashboard'
						: user?.roleId == 2
						? '/dashboard'
						: '/artist/dashboard'
					: '/'
			}`
		},
		{ label: 'Búsqueda de Requerimientos' }
	];

	return (
		<MainLayout>
			<BreadcrumbElement items={breadcrumbs} />
			<div className="mb-4">
				<div className="flex flex-col sm:flex-row justify-between sm:items-center">
					<div>
						<h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
							Búqueda de requerimientos
						</h1>
						<p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
							Aquí podrás buscar requerimientos de trabajos artísticos. Usa los filtros avanzados si
							deseas afinar tu búsqueda.
						</p>
					</div>
				</div>
			</div>

			<TableComponent
				searchColumns={['name', 'serviceType', 'region', 'commune', 'estimatedTime']}
				advanced
				pagination
				rowsPerPage={6}
				columns={columns}
				rows={requirementsToFilter} // Cambiado para usar los requisitos filtrados
				options
				showModal={() => setIsFiltersOpen(true)}
				modalBtnMsg="Filtros avanzados"
				advancedBtn
				optionMsg="Ver Requerimiento"
				singleOption={true}
				singleOptionFunction={handleRedirect}
			/>
			{/* Sidebar de filtros avanzados */}
			<div
				className={`fixed inset-0 z-40 flex transition-all duration-300 ${
					isFiltersOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
				}`}
			>
				{/* Fondo oscuro */}
				<div
					className="fixed inset-0 bg-black bg-opacity-50"
					onClick={() => setIsFiltersOpen(false)} // Cerrar el menú al hacer clic en el fondo
				></div>

				<FilterSidebarComponent
					isOpen={isFiltersOpen}
					onApplyFilters={handleApplyFilters}
					onClearFilters={handleClearFilters}
					onClose={() => setIsFiltersOpen(false)}
				/>
			</div>
		</MainLayout>
	);
};

export default RequirementsFinderView;
