import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import StatisticsLayout from '../../layouts/StatisticsLayout.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';

// Registrar los componentes de Chart.js necesarios
ChartJS.register(ArcElement, Tooltip, Legend);

const AdminUsersStatisticsView = () => {
	const breadcrumbs = [
		{ label: 'Dashboard', href: '/admin/dashboard' },
		{ label: 'Estadisticas Generales', href: '/admin/statistics' },
		{ label: 'Usuarios' }
	];
	const usersStatistics = [
		{
			total: '21',
			byRoles: {
				artist: '10',
				clients: '8',
				admins: '5'
			},
			byUsers: {
				artist: '10',
				clients: '8'
			}
		}
	];

	// Datos para el gráfico de torta por roles
	const rolesData = {
		labels: ['Artistas', 'Clientes', 'Administradores'],
		datasets: [
			{
				label: 'Cantidad de usuarios por rol',
				data: [
					parseInt(usersStatistics[0].byRoles.artist),
					parseInt(usersStatistics[0].byRoles.clients),
					parseInt(usersStatistics[0].byRoles.admins)
				],
				backgroundColor: [
					'rgba(75, 192, 192, 0.6)',
					'rgba(255, 99, 132, 0.6)',
					'rgba(54, 162, 235, 0.6)'
				],
				borderColor: ['rgb(75, 192, 192)', 'rgb(255, 99, 132)', 'rgb(54, 162, 235)'],
				borderWidth: 1
			}
		],
		animations: {
			tension: {
				duration: 1000,
				easing: 'linear',
				from: 1,
				to: 0,
				loop: true
			}
		},
		scales: {
			y: {
				// defining min and max so hiding the dataset does not change scale range
				min: 0,
				max: 100
			}
		}
	};

	// Datos para el gráfico de torta por tipo de usuario
	const usersData = {
		labels: ['Artistas', 'Clientes'],
		datasets: [
			{
				label: 'Cantidad de tipos de usuarios',
				data: [
					parseInt(usersStatistics[0].byUsers.artist),
					parseInt(usersStatistics[0].byUsers.clients)
				],
				backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 99, 132, 0.6)'],
				borderColor: ['rgb(75, 192, 192)', 'rgb(255, 99, 132)'],
				borderWidth: 1
			}
		],
		animations: {
			tension: {
				duration: 1000,
				easing: 'linear',
				from: 1,
				to: 0,
				loop: true
			}
		},
		scales: {
			y: {
				min: 0,
				max: 100
			}
		}
	};

	return (
		<AdminLayout>
			<BreadcrumbElement items={breadcrumbs} />
			<div className="mb-4">
				<h1 className="text-4xl font-bold tracking-wide">Estadísticas Generales</h1>
				<p className="tracking-wider">Aquí se muestran estadísticas generales</p>
			</div>
			<StatisticsLayout>
				<div className="grid grid-cols-2 justify-center gap-4 items-center mb-4">
					{/* Gráfico de torta por roles */}
					<div className="bg-white w-full h-[20rem] flex flex-col text-center items-center justify-center  py-8 rounded-md shadow-md">
						<p className="uppercase font-semibold mb-4">Por Rol</p>
						<div style={{ position: 'relative', width: '100%', height: '100%' }}>
							<Pie data={rolesData} options={{ maintainAspectRatio: false }} />
						</div>
					</div>

					{/* Gráfico de torta por tipo de usuario */}
					<div className="bg-white w-full h-[20rem] flex flex-col text-center items-center justify-center  py-8 rounded-md shadow-md">
						<p className="uppercase font-semibold mb-4">Por Tipo de Usuario</p>
						<div style={{ position: 'relative', width: '100%', height: '100%' }}>
							<Pie data={usersData} options={{ maintainAspectRatio: false }} />
						</div>
					</div>
				</div>
			</StatisticsLayout>
		</AdminLayout>
	);
};

export default AdminUsersStatisticsView;
