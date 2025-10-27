import React, { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import TransactionReceivedComponent from '../../components/Transactions/TransactionReceivedComponent.jsx';
import TransactionPendingComponent from '../../components/Transactions/TransactionPendingComponent.jsx';
import TransactionDoneComponent from '../../components/Transactions/TransactionDoneComponent.jsx';

const AdminTransactionView = () => {
  const [activeTab, setActiveTab] = useState('clients');

  const breadcrumbs = [
    { label: 'Dashboard', href: '/admin/Dashboard' },
    { label: 'Transacciones' }
  ];

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Registro de transacciones
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Aquí puedes revisar el registro de transacciones
            </p>
          </div>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-3 w-full justify-between  items-center mb-4 gap-2`}
      >
        <div
          className={`bg-white rounded-md shadow-md  w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 border-b-4 transition-all ${
            activeTab == 'clients' ? 'border-magenta' : 'border-transparent hover:bg-light '
          }  cursor-pointer`}
          onClick={() => setActiveTab('clients')}
        >
          <p className="uppercase text-sm font-semibold">Pagos recibido Clientes</p>
        </div>

        <div
          className={`bg-white rounded-md shadow-md  w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 border-b-4 transition-all ${
            activeTab == 'artist' ? 'border-magenta' : 'border-transparent hover:bg-light '
          }  cursor-pointer`}
          onClick={() => setActiveTab('artist')}
        >
          <p className="uppercase text-sm font-semibold">Pagos pendientes Artistas</p>
        </div>

        <div
          className={`bg-white rounded-md  shadow-md w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 border-b-4 transition-all ${
            activeTab == 'done' ? 'border-magenta' : 'border-transparent hover:bg-light '
          }  cursor-pointer`}
          onClick={() => setActiveTab('done')}
        >
          <p className="uppercase text-sm font-semibold">Pagos Realizados</p>
        </div>
      </div>

      {activeTab == 'clients' && <TransactionReceivedComponent />}
      {activeTab == 'artist' && <TransactionPendingComponent />}
      {activeTab == 'done' && <TransactionDoneComponent />}
    </AdminLayout>
  );
};

export default AdminTransactionView;
