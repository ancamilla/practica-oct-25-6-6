import AdminLayout from '../../layouts/AdminLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import { useUser } from '../../context/userContext.jsx';
import { FaPaintBrush, FaRegMoneyBillAlt, FaRegUser, FaUsers, FaWpforms } from 'react-icons/fa';
import { MdOutlineSearch } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { axiosResponse } from '../../helpers/responses.js';
import { useEffect, useState } from 'react';

const DashboardView = () => {
  const breadcrumbs = [{ label: 'Dashboard', href: '/admin/dashboard' }];

  const { user } = useUser();
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    totalIncomes: 0,
    totalMatches: 0
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // const selectedSub =
  // 	'flex items-center my-2 cursor-pointer p-2 bg-dark text-white border border-medium transition duration-75 rounded-md ml-8 group hover:bg-black uppercase';

  const fetchDashboardData = async () => {
    try {
      const { error, data, msg } = await axiosResponse({
        url: `/profiles/admin-dashboard`
      });
      if (!error) {
        setDashboardData(data);
      } else {
        console.error(msg);
      }
    } catch (error) {
      console.error('Error al obtener información del dashboard:', error);
    }
  };

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />
      <div className="mb-4">
        <h3 className="text-4xl font-bold tracking-wide">Hola {user.name}!</h3>
        <p className="tracking-wider">Bienvenido a tu cuenta de CreatiMatch</p>
      </div>
      <main>
        <h4 className="font-bold mb-2 ">Datos Relevantes</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 w-full justify-between gap-2 items-center mb-4">
          {/* <div className="bg-white w-full flex flex-col  text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md">
            <p className="uppercase text-lg ">Cantidad de usuarios</p>
            <p className="font-bold text-2xl">{dashboardData.totalUsers}</p>
          </div> */}
          <div className="bg-white w-full flex flex-col  text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md">
            <p className="uppercase text-lg ">Cantidad de artistas</p>
            <p className="font-bold text-2xl">{dashboardData.totalArtist}</p>
          </div>
          <div className="bg-white w-full flex flex-col  text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md">
            <p className="uppercase text-lg ">Cantidad de clientes</p>
            <p className="font-bold text-2xl">{dashboardData.totalClient}</p>
          </div>
          <div className="bg-white w-full flex flex-col text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md">
            <p className="uppercase text-lg ">Cantidad de matches</p>
            <p className="font-bold text-2xl">{dashboardData.totalMatches}</p>
          </div>
          <div className="bg-white w-full flex flex-col text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md">
            <p className="uppercase text-lg ">Ingresos por requerimientos</p>
            <p className="font-bold text-2xl">$ {dashboardData.totalIncomes.toLocaleString('es')}</p>
          </div>
        </div>

        <h4 className="font-bold mb-2 ">Accesos Rápidos</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 w-full justify-between gap-2 items-center mb-4">
          <div
            onClick={() => navigate('/admin/users/admins')}
            className="bg-white cursor-pointer hover:bg-dark transition-all hover:text-light w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md"
          >
            <div className="mr-2">
              <FaUsers size={32} />
            </div>

            <p className="uppercase text-sm font-semibold">Gestión usuarios Administradores</p>
          </div>

          <div
            onClick={() => navigate('/admin/art-and-services/services')}
            className="bg-white cursor-pointer hover:bg-dark transition-all hover:text-light w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md"
          >
            <div className="mr-2">
              <FaPaintBrush size={32} />
            </div>

            <p className="uppercase text-sm font-semibold">Gestión Servicios</p>
          </div>

          <div
            onClick={() => navigate('/admin/commissions')}
            className="bg-white cursor-pointer hover:bg-dark transition-all hover:text-light w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md"
          >
            <div className="mr-2">
              <FaRegMoneyBillAlt size={32} />
            </div>

            <p className="uppercase text-sm font-semibold">Gestión comisiones</p>
          </div>
        </div>
      </main>
    </AdminLayout>
  );
};

export default DashboardView;
