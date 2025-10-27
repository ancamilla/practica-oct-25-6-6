import { useEffect, useRef, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import InputElement from '../../components/Elements/InputElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';
import ModalElement from '../../components/Elements/ModalElement.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminCommissionsView = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isArtistModalOpen, setIsArtistModalOpen] = useState(false);
  const [loading, setLoading] = useState(true); // Estado de carga
  const [clientLoading, setClientLoading] = useState(true); // Estado de carga
  const [artistLoading, setArtistLoading] = useState(true); // Estado de carga
  const [commissions, setCommissions] = useState([]); // Estado de carga
  const [artistCommissions, setArtistCommissions] = useState([]); // Estado de carga
  const [activeCommission, setActiveCommission] = useState(null);
  const [ArtistActiveCommission, setArtistActiveCommission] = useState(null);
  const [activeTab, setActiveTab] = useState('artista');

  // Creacion
  const [commisionData, setCommisionData] = useState({
    percent: 0,
    isActive: true
  });
  // errores

  const [commisionDataError, setCommisionDataError] = useState({
    percent: false,
    message: 'Comisión no válida'
  });

  const breadcrumbs = [{ label: 'Dashboard', href: '/admin/dashboard' }, { label: 'Comisiones' }];

  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    fetchActiveCommission();
    fetchArtistActiveCommission();
    fetchCommisionsServices();
    fetchArtistCommisionsServices();
  }, []);
  const fetchActiveCommission = async () => {
    setClientLoading(true);
    const { error, data, msg } = await axiosResponse({ url: '/commisions/get-active' });
    if (!error) {
      setActiveCommission(data.percent);
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
    setClientLoading(false);
  };

  const fetchArtistActiveCommission = async () => {
    setArtistLoading(true);
    const { error, data, msg } = await axiosResponse({ url: '/commisions/artist/get-active' });
    if (!error) {
      setArtistActiveCommission(data.percent);
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
    setArtistLoading(false);
  };

  const fetchCommisionsServices = async () => {
    setLoading(true); // Inicia el estado de carga
    const { error, data } = await axiosResponse({ url: '/commisions/all' });
    if (!error) {
      setArtistCommissions(
        data.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: 'long', // Esto muestra el mes en texto largo (e.g., "abril")
            year: 'numeric'
          }),
          percent: item.percent + '%',
          isActive: item.isActive ? 'Activo' : 'Inactivo' // Ejemplo de transformación
        }))
      );
    }
  };

  const fetchArtistCommisionsServices = async () => {
    setLoading(true); // Inicia el estado de carga
    const { error, data } = await axiosResponse({ url: '/commisions/artist/all' });
    if (!error) {
      setCommissions(
        data.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: 'long', // Esto muestra el mes en texto largo (e.g., "abril")
            year: 'numeric'
          }),
          percent: item.percent + '%',
          isActive: item.isActive ? 'Activo' : 'Inactivo' // Ejemplo de transformación
        }))
      );
    }
  };

  const handleCommisionChange = (e) => {
    const { name, value } = e.target;

    setCommisionDataError((prev) => ({ percent: false, message: '' }));

    if (parseInt(value, 10) > 100) {
      setCommisionDataError((prev) => ({
        percent: true,
        message: 'La comisión no puede ser mayor al 100%'
      }));
    }

    setCommisionData({ ...commisionData, [name]: value });
  };

  // dia mes año

  const handleCreateNewCommision = async () => {
    const { percent } = commisionData;

    setCommisionDataError({ percent: false });
    var validationError = false;

    if (!percent || percent == '' || percent > 100 || percent == '.') {
      setCommisionDataError((prev) => ({ ...prev, percent: true }));
      validationError = true;
    }

    if (validationError) {
      return;
    }

    const { error, msg } = await axiosResponse({
      url: '/commisions/create',
      method: 'post',
      body: commisionData
    });
    if (!error) {
      setIsModalOpen(false);
      fetchCommisionsServices();
      fetchActiveCommission();
      toast.success(msg, { position: 'bottom-right' });
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };
  const handleCreateNewArtistCommision = async () => {
    const { percent } = commisionData;

    setCommisionDataError({ percent: false });
    var validationError = false;

    if (!percent || percent == '' || percent > 100 || percent == '.') {
      setCommisionDataError((prev) => ({ ...prev, percent: true }));
      validationError = true;
    }

    if (validationError) {
      return;
    }

    const { error, msg } = await axiosResponse({
      url: '/commisions/artist/create',
      method: 'post',
      body: commisionData
    });
    if (!error) {
      setIsArtistModalOpen(false);
      fetchArtistCommisionsServices();
      fetchArtistActiveCommission();
      toast.success(msg, { position: 'bottom-right' });
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };

  const columns = [
    { header: 'Fecha de inicio', accessor: 'createdAt', sortable: true, align: 'left' },
    { header: 'Comisión', accessor: 'percent', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'isActive', sortable: true, align: 'center' }
  ];

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Gestión de Comisiones
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Aquí puedes definir el porcentaje de comisión que se aplicará a los clientes.
            </p>
          </div>
        </div>
      </div>

      <div className={`flex md:grid-cols-2 w-full justify-center gap-2 items-center mb-4 `}>
        <div
          className={` bg-white p-4 w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md`}
        >
          <div className="flex justify-between mb-4 items-center">
            <h3 className="text-3xl flex flex-col gap-4">
              Comisión Actual del Artista
              <p className="font-bold">{!artistLoading ? `${ArtistActiveCommission}%` : '-'}</p>
              <ButtonElement
                size="m"
                text="Modificar comisión"
                icon="edit"
                variant="magenta"
                iconAlign="right"
                onClick={() => setIsArtistModalOpen(true)}
              />
            </h3>
          </div>
        </div>
        <div
          className={` bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md`}
        >
          <div className="flex justify-between mb-4 items-center">
            <h3 className="text-3xl flex flex-col gap-4">
              Comisión Actual del Cliente
              <p className="font-bold">{!clientLoading ? `${activeCommission}%` : '-'}</p>
              <ButtonElement
                size="m"
                text="Modificar comisión"
                icon="edit"
                variant="magenta"
                iconAlign="right"
                onClick={() => setIsModalOpen(true)}
              />
            </h3>
          </div>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 w-full justify-between shadow rounded-md items-center mb-4`}
      >
        <div
          className={`bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 border-b-4 transition-all ${
            activeTab == 'artista' ? 'border-magenta' : 'border-transparent hover:bg-light '
          }  cursor-pointer`}
          onClick={() => setActiveTab('artista')}
        >
          <p className="uppercase text-sm font-semibold">Histórico Comisión Artista</p>
        </div>

        <div
          className={`bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 border-b-4 transition-all ${
            activeTab == 'cliente' ? 'border-magenta' : 'border-transparent hover:bg-light '
          }  cursor-pointer`}
          onClick={() => setActiveTab('cliente')}
        >
          <p className="uppercase text-sm font-semibold">Histórico Comisión Cliente</p>
        </div>
      </div>

      <div className="mb-4"></div>
      {activeTab == 'artista' && (
        <TableComponent
          columns={columns}
          rows={commissions}
          noOptions={true}
          minimalistStyle
          pagination
          loading={loading}
        />
      )}
      {activeTab == 'cliente' && (
        <TableComponent
          columns={columns}
          rows={artistCommissions}
          minimalistStyle
          pagination
          loading={loading}
          noOptions={true}
        />
      )}

      <ToastContainer />

      <ModalElement
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Modificar comisión del Cliente"
        continueFunction={handleCreateNewCommision}
        cancelButton
        continueButton
        title="Modificar comisión del Cliente"
        subtitle="Define aquí un nuevo porcentaje de comisión. Este valor aplicará para todo nuevo requerimiento que se publique."
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese nueva comision"
            name="percent"
            placeholder="Comision"
            required
            size="xl"
            isPercent={true}
            error={commisionDataError.percent}
            errorMessage={commisionDataError.message}
            onChange={handleCommisionChange}
            max={100}
          />
        </div>
        <p className="mt-4 italic">
          Los requerimientos ya publicados y los matches en ejecución, mantendrán su comisión
          original.
        </p>
      </ModalElement>
      <ModalElement
        isOpen={isArtistModalOpen}
        closeModal={() => setIsArtistModalOpen(false)}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Modificar comisión del artista"
        continueFunction={handleCreateNewArtistCommision}
        cancelButton
        continueButton
        title="Modificar comisión del Artista"
        subtitle="Define aquí un nuevo porcentaje de comisión del artista. Este valor aplicará para todo nuevo requerimiento que se publique."
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese nueva comision"
            name="percent"
            placeholder="Comision"
            required
            size="xl"
            error={commisionDataError.percent}
            errorMessage={commisionDataError.message}
            onChange={handleCommisionChange}
            isPercent={true}
            max={100}
          />
        </div>
        <p className="mt-4 italic">
          Los requerimientos ya publicados y los matches en ejecución, mantendrán su comisión
          original.
        </p>
      </ModalElement>
    </AdminLayout>
  );
};

export default AdminCommissionsView;
