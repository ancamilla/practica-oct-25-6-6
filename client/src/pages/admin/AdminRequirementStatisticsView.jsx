import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import StatisticsLayout from '../../layouts/StatisticsLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';

// Registrar los componentes de Chart.js necesarios
ChartJS.register(ArcElement, Tooltip, Legend);

const AdminRequirementStatisticsView = () => {
	const breadcrumbs = [
		{ label: 'Dashboard', href: '/admin/dashboard' },
		{ label: 'Estadisticas Generales', href: '/admin/statistics' },
		{ label: 'Requerimientos' }
	];

	const MatchesStatistics = [
		{
			total: '6',
			byPrice: {
				'-million': '2',
				'+1million': '4'
			},
			byArt: {
				visual: '4',
				musical: '1',
				performing: '1'
			},
			byRegion: {
				arica: '2',
				coquimbo: '2',
				chiloe: '2'
			},
			byService: {
				muralismo: '2',
				fotografía: '1',
				dibujo: '1',
				canto: '1',
				teatro: '1'
			}
		}
	];

	// Datos para los gráficos de torta
	const priceData = {
		labels: ['Menos de un million', 'Mas de un Million'],
		datasets: [
			{
				label: 'Cantidad por precio',
				data: [MatchesStatistics[0].byPrice['-million'], MatchesStatistics[0].byPrice['+1million']],
				backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 99, 132, 0.6)'],
				borderColor: ['rgb(75, 192, 192)', 'rgb(255, 99, 132)'],
				borderWidth: 1
			}
		]
	};
	const serviceData = {
		labels: ['Muralismo', 'Fotografía', 'Dibujo', 'Canto', 'Teatro'],
		datasets: [
			{
				label: 'Cantidad por servicio',
				data: [
					MatchesStatistics[0].byService.muralismo,
					MatchesStatistics[0].byService.fotografía,
					MatchesStatistics[0].byService.dibujo,
					MatchesStatistics[0].byService.canto,
					MatchesStatistics[0].byService.teatro
				],
				backgroundColor: [
					'rgba(75, 192, 192, 0.6)',
					'rgba(255, 99, 132, 0.6)',
					'rgba(54, 162, 235, 0.6)',
					'rgba(153, 102, 255, 0.6)',
					'rgba(255, 159, 64, 0.6)'
				],
				borderColor: [
					'rgb(75, 192, 192)',
					'rgb(255, 99, 132)',
					'rgb(54, 162, 235)',
					'rgb(153, 102, 255)',
					'rgb(255, 159, 64)'
				],
				borderWidth: 1
			}
		]
	};

	const artData = {
		labels: ['Visual', 'Musical', 'Escénicos'],
		datasets: [
			{
				label: 'Cantidad por tipo de arte',
				data: [
					MatchesStatistics[0].byArt.visual,
					MatchesStatistics[0].byArt.musical,
					MatchesStatistics[0].byArt.performing
				],
				backgroundColor: [
					'rgba(255, 159, 64, 0.6)',
					'rgba(153, 102, 255, 0.6)',
					'rgba(54, 162, 235, 0.6)'
				],
				borderColor: ['rgb(255, 159, 64)', 'rgb(153, 102, 255)', 'rgb(54, 162, 235)'],
				borderWidth: 1
			}
		]
	};

	const regionData = {
		labels: ['Arica', 'Coquimbo', 'Chiloe'],
		datasets: [
			{
				label: 'Cantidad por región',
				data: [
					MatchesStatistics[0].byRegion.arica,
					MatchesStatistics[0].byRegion.coquimbo,
					MatchesStatistics[0].byRegion.chiloe
				],
				backgroundColor: [
					'rgba(255, 99, 132, 0.6)',
					'rgba(53, 162, 235, 0.6)',
					'rgba(75, 192, 192, 0.6)'
				],
				borderColor: ['rgb(255, 99, 132)', 'rgb(53, 162, 235)', 'rgb(75, 192, 192)'],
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
				<div className="grid grid-cols-4 justify-between gap-2 items-center mb-4">
					{/* Mostrar gráfico de torta por precio */}
					<div className="bg-white w-full h-[20rem]  flex flex-col text-center items-center justify-center py-8 rounded-md shadow-md">
						<p className="uppercase font-semibold">Por Precio</p>
						<div style={{ position: 'relative', width: '100%', height: '100%' }}>
							<Pie data={priceData} options={{ maintainAspectRatio: false }} />
						</div>
					</div>

					{/* Mostrar gráfico de torta por arte */}
					<div className="bg-white w-full h-[20rem]  flex flex-col text-center items-center justify-center py-8 rounded-md shadow-md">
						<p className="uppercase font-semibold">Por Arte</p>
						<div style={{ position: 'relative', width: '100%', height: '100%' }}>
							<Pie data={artData} options={{ maintainAspectRatio: false }} />
						</div>
					</div>

					{/* Mostrar gráfico de torta por servicio */}
					<div className="bg-white w-full h-[20rem]  flex flex-col text-center items-center justify-center py-8 rounded-md shadow-md">
						<p className="uppercase font-semibold">Por Servicios</p>
						<div style={{ position: 'relative', width: '100%', height: '100%' }}>
							<Pie data={serviceData} options={{ maintainAspectRatio: false }} />
						</div>
					</div>

					{/* Mostrar gráfico de torta por región */}
					<div className="bg-white w-full h-[20rem]  flex flex-col text-center items-center justify-center py-8 rounded-md shadow-md">
						<p className="uppercase font-semibold">Por Región</p>
						<div style={{ position: 'relative', width: '100%', height: '100%' }}>
							<Pie data={regionData} options={{ maintainAspectRatio: false }} />
						</div>
					</div>
				</div>
			</StatisticsLayout>
		</AdminLayout>
	);
};

export default AdminRequirementStatisticsView;
