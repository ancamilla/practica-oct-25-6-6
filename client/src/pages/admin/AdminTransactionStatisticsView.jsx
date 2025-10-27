import React, { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import { axiosResponse } from '../../helpers/responses.js';

const AdminTransactionStatisticsView = () => {
  const [loading, setLoading] = useState(true); // Estado de carga
  const [statisticsData, setStatisticsData] = useState({
    matchQty: 0,
    totalArtistCommisionPayed: 0,
    totalArtistPayed: 0,
    totalArtistRequerimentPayed: 0,
    totalBenefit: 0,
    totalClientCommisions: 0,
    totalClientIncome: 0
  }); // Estado de carga

  useEffect(() => {
    fetchAdminStatistics();
  }, []);

  const fetchAdminStatistics = async () => {
    setLoading(true);
    const { error, data, msg } = await axiosResponse({ url: '/requirements/admin-statistics' });
    if (!error) {
      setStatisticsData(data);
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
    setLoading(false);
  };

  const breadcrumbs = [
    { label: 'Dashboard', href: '/admin/dashboard' },
    { label: 'Estadísticas de transacciones' }
  ];

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />
      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Estadísticas de Transacciones
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Aquí se mostraran Estadísticas relacionadas a las transacciones{' '}
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white shadow rounded-md p-2">
          <h3 class>Ingreso cliente</h3>
          <div className="h-[1px] w-full bg-gray opacity-30 my-2" />
          <div className="flex flex-col gap-4">
            <div>
              <h4 className="font-bold">Total Ingresos por requerimiento</h4>
              <p clas>${statisticsData.totalClientIncome.toLocaleString('es')}</p>
            </div>
            <div>
              <h4 className="font-bold">Total Comisiones por requerimiento</h4>
              <p>${statisticsData.totalClientCommisions.toLocaleString('es')}</p>
            </div>
          </div>
        </div>
        <div className="bg-white shadow rounded-md p-2">
          <h3 class>Egreso artista</h3>
          <div className="h-[1px] w-full bg-gray opacity-30 my-2" />
          <div className="flex flex-col gap-2">
            <div>
              <h4 className="font-bold">Total Pagados por requerimiento</h4>
              <p>${statisticsData.totalBudgets?.toLocaleString('es')}</p>
            </div>
            <div>
              <h4 className="font-bold">Total Comisiones por requerimiento</h4>
              <p>${statisticsData.totalArtistCommisionPayed.toLocaleString('es')}</p>
            </div>
            <div>
              <h4 className="font-bold">Total pagado a artistas</h4>
              <p>${statisticsData.totalArtistPayed.toLocaleString('es')}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="bg-white shadow rounded-md p-2">
            <h3 class>Beneficio</h3>
            <div className="h-[1px] w-full bg-gray opacity-30 my-2" />
            <div>
              <h4 className="font-bold">Total comisiones creatimatch</h4>
              <p>${statisticsData.totalBenefit.toLocaleString()}</p>
            </div>
          </div>
          <div className="bg-white shadow rounded-md p-2">
            <h3 class>Total Match</h3>
            <div className="h-[1px] w-full bg-gray opacity-30 my-2" />
            <div>
              <h4 className="font-bold">Cantidad de Match</h4>
              <p>{statisticsData.matchQty.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminTransactionStatisticsView;
