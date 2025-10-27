import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import StatisticsLayout from '../../layouts/StatisticsLayout.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';

// Registrar los componentes de Chart.js necesarios
ChartJS.register(ArcElement, Tooltip, Legend);

const AdminMatchesStatisticsView = () => {
	const breadcrumbs = [
		{ label: 'Dashboard', href: '/admin/Dashboard' },
		{ label: 'Estadisticas Generales', href: '/admin/statistics' },
		{ label: 'Matches' }
	];

	const MatchesStatistics = [
		{
			total: '4',
			byStatus: {
				estado1: '1',
				estado2: '1',
				estado3: '2',
				estado4: '0'
			}
		}
	];

	// Datos para el gráfico de torta
	const statusData = {
		labels: ['Estado 1', 'Estado 2', 'Estado 3', 'Estado 4'],
		datasets: [
			{
				label: 'Cantidad de Matches por Estado',
				data: [
					parseInt(MatchesStatistics[0].byStatus.estado1),
					parseInt(MatchesStatistics[0].byStatus.estado2),
					parseInt(MatchesStatistics[0].byStatus.estado3),
					parseInt(MatchesStatistics[0].byStatus.estado4)
				],
				backgroundColor: [
					'rgba(75, 192, 192, 0.6)',
					'rgba(255, 99, 132, 0.6)',
					'rgba(54, 162, 235, 0.6)',
					'rgba(255, 206, 86, 0.6)'
				],
				borderColor: [
					'rgb(75, 192, 192)',
					'rgb(255, 99, 132)',
					'rgb(54, 162, 235)',
					'rgb(255, 206, 86)'
				],
				borderWidth: 1
			}
		]
	};

	return (
		<AdminLayout>
			<BreadcrumbElement items={breadcrumbs} />
			<div className="mb-4">
				<h1 className="text-4xl font-bold tracking-wide">Estadísticas Generales</h1>
				<p className="tracking-wider">Aquí se muestran estadísticas generales</p>
			</div>
			<StatisticsLayout>
				<div className="grid grid-cols-1 justify-between gap-2 items-center mb-4">
					{/* Gráfico de torta */}

					<div className="bg-white w-full h-[20rem] flex flex-col text-center items-center justify-center  py-8 rounded-md shadow-md">
						<p className="uppercase font-semibold mb-4">Estadísticas por Estado</p>
						<div style={{ position: 'relative', width: '100%', height: '100%' }}>
							<Pie data={statusData} options={{ maintainAspectRatio: false }} />
						</div>
					</div>
				</div>
			</StatisticsLayout>
		</AdminLayout>
	);
};

export default AdminMatchesStatisticsView;
