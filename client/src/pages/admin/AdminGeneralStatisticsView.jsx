import { Pie } from 'react-chartjs-2';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';
import { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';
import { toast } from 'react-toastify';

const AdminGeneralStatisticsView = () => {
  const [statisticsData, setStatisticsData] = useState({
    usersStatistics: [],
    RequerimentStatistics: [],
    MatchesStatistics: []
  });
  const [loading, setLoading] = useState(true);

  const breadcrumbs = [
    { label: 'Dashboard', href: '/admin/dashboard' },
    { label: 'Estadísticas Generales' }
  ];

  useEffect(() => {
    fetchStatisticsData();
  }, []);

  const fetchStatisticsData = async () => {
    setLoading(true);
    const { error, data, msg } = await axiosResponse({ url: '/profiles/admin-statistics' });
    if (!error) {
      setStatisticsData(data);
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
    setLoading(false);
  };

  const rolesData = {
    labels:
      statisticsData.usersStatistics[0]?.byRoles &&
      Object.keys(statisticsData?.usersStatistics[0]?.byRoles),
    datasets: [
      {
        label: 'Cantidad de usuarios por rol',
        data:
          statisticsData.usersStatistics[0]?.byRoles &&
          Object.values(statisticsData.usersStatistics[0]?.byRoles),
        backgroundColor: [
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)'
        ],
        borderColor: ['rgb(75, 192, 192)', 'rgb(255, 99, 132)', 'rgb(54, 162, 235)'],
        borderWidth: 1
      }
    ]
  };

  const serviceData = {
    labels:
      statisticsData.RequerimentStatistics[0]?.byService &&
      Object.keys(statisticsData.RequerimentStatistics[0]?.byService),
    datasets: [
      {
        label: 'Cantidad por servicio',
        data:
          statisticsData.RequerimentStatistics[0]?.byService &&
          Object.values(statisticsData.RequerimentStatistics[0]?.byService),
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

  const statusData = {
    labels:
      statisticsData.MatchesStatistics[0]?.byStatus &&
      Object.keys(statisticsData.MatchesStatistics[0]?.byStatus),
    datasets: [
      {
        label: 'Cantidad de Matches por Estado',
        data:
          statisticsData.MatchesStatistics[0]?.byStatus &&
          Object.values(statisticsData.MatchesStatistics[0]?.byStatus),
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-between gap-2 items-center mb-4">
        <div className="bg-white w-full h-[22rem] flex flex-col text-center items-center justify-center py-8 rounded-md shadow-md">
          <p className="uppercase font-semibold mb-4">Estadísticas de Usuarios</p>
          <Pie data={rolesData} options={{ maintainAspectRatio: false }} />
        </div>
        <div className="bg-white w-full h-[22rem] flex flex-col text-center items-center justify-center py-8 rounded-md shadow-md">
          <p className="uppercase font-semibold mb-4">Estadísticas de Requerimientos</p>
          <Pie data={serviceData} options={{ maintainAspectRatio: false }} />
        </div>
        <div className="bg-white w-full h-[22rem] flex flex-col text-center items-center justify-center py-8 rounded-md shadow-md">
          <p className="uppercase font-semibold mb-4">Estadísticas de Matches</p>
          <Pie data={statusData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminGeneralStatisticsView;
