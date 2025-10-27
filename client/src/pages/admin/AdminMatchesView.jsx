/* eslint-disable react-hooks/exhaustive-deps */
import AdminLayout from '../../layouts/AdminLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const AdminMatchesView = () => {
  // hooks

  const [isEditMatchesModalOpen, setIsEditMatchesModalOpen] = useState(false);
  // const [isDeleteMatchesModalOpen, setIsDeleteMatchesModalOpen] = useState(false);
  const [requirements, setRequirements] = useState([]);
  const [match, setMatch] = useState([]);
  const [activeTab, setActiveTab] = useState('requirement');

  // selected
  // const [selectedEditMatch, setSelectedEditRequirement] = useState({
  // 	name: null,
  // });

  useEffect(() => {
    fetchRequirement();
    fetchMatch();
  }, []);

  const navigate = useNavigate();

  // functions
  const fetchRequirement = async () => {
    try {
      const { error, data, msg } = await axiosResponse({ url: '/requirements/all' });
      if (!error) {
        const transformedData = data.map((requirement) => ({
          ...requirement,
          isVisible: requirement.isVisible ? 'Publicado' : 'Oculto',
          budgetNumber: parseInt(requirement.budget, 10),
          estimatedTimeNumber: parseInt(requirement.estimatedTime, 10),
          budget: `$ ${parseInt(requirement.budget, 10).toLocaleString('es')} CLP`,
          estimatedTime: `${requirement.estimatedTime} semanas`,
          createdAt: dayjs(requirement.createdAt).locale('es').format('D [de] MMMM [de] YYYY'),
          actions: [(e) => handleViewRequirement(e), (e) => handleChangeVisibiolityRequirement(e)]
        }));
        setRequirements(transformedData);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };

  const handleViewRequirement = ({ id }) => {
    navigate(`/admin/view-requirement/1/${id}`);
  };
  const fetchMatch = async () => {
    try {
      const { error, data, msg } = await axiosResponse({ url: '/match/all' });
      if (!error) {
        const transformedData = data.map((match) => ({
          id: match.id,
          requiremetnName: match.requirements.name,
          client: match.clients.profiles.name,
          artist: match.artists.profiles.name,
          date: new Date(match.createdAt).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
          }),
          sendPay: match.sendPay,
          status: match.matchstatusDates[0].MatchStatus.name,
          actions: [(e) => handleOpenModal(e)]
        }));
        setMatch(transformedData);
      } else {
        console.error(msg);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };
  const breadcrumbs = [{ label: 'Dashboard', href: '/admin/dashboard' }, { label: 'Matches' }];

  const handleOpenModal = () => {
    // setSelectedEditRequirement(e);
    setIsEditMatchesModalOpen(true);
  };

  const columnsReq = [
    { header: 'Requerimiento', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Tipo de Servicio', accessor: 'serviceName', sortable: true, align: 'center' },
    { header: 'Presupuesto', accessor: 'budget', sortable: true, align: 'center' },
    { header: 'Región', accessor: 'region', sortable: true, align: 'center' },
    { header: 'Fecha de creación', accessor: 'createdAt', sortable: true, align: 'center' },
    { header: 'Visibilidad', accessor: 'isVisible', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'status', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver Requerimiento', 'Editar visibilidad'],
      sortable: true,
      align: 'right' // Nombres de los botones
    }
  ];
  const columnsMatch = [
    { header: 'Id', accessor: 'id', sortable: true, align: 'right' },
    {
      header: 'Nombre del Requerimiento',
      accessor: 'requiremetnName',
      sortable: true,
      align: 'left'
    },
    { header: 'Cliente', accessor: 'client', sortable: true, align: 'left' },
    { header: 'Artista', accessor: 'artist', sortable: true, align: 'left' },
    { header: 'Fecha Creación', accessor: 'date', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'status', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver Requerimiento'],
      sortable: true,
      align: 'right' // Nombres de los botones
    }
  ];

  const handleChangeVisibiolityRequirement = async ({ id }) => {
    try {
      const { error } = await axiosResponse({
        url: `/requirements/change-status/${id}`,
        method: 'put'
      });

      if (!error) {
        toast.success('Visibilidad actualizada correctamente', { position: 'bottom-right' });
        fetchRequirement();
      }
    } catch (error) {
      console.error('Error al actualizar el estado:', error);
    }
  };

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Gestión de Requerimientos
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Aquí gestiona los requerimientos
            </p>
          </div>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 w-full justify-between gap-2 items-center mb-4`}
      >
        <div
          className={`bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md border-b-4 transition-all ${
            activeTab == 'requirement' ? 'border-magenta' : 'border-transparent'
          }  cursor-pointer`}
          onClick={() => setActiveTab('requirement')}
        >
          <p className="uppercase text-sm font-semibold">Ver Requerimientos</p>
        </div>

        <div
          className={`bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md border-b-4 transition-all ${
            activeTab == 'matches' ? 'border-magenta' : 'border-transparent'
          }  cursor-pointer`}
          onClick={() => setActiveTab('matches')}
        >
          <p className="uppercase text-sm font-semibold">Ver Matches</p>
        </div>
      </div>

      {activeTab == 'requirement' ? (
        <TableComponent columns={columnsReq} rows={requirements} options pagination />
      ) : (
        <TableComponent
          columns={columnsMatch}
          rows={match}
          options
          pagination
          optionMsg="Ver Match"
          singleOption={true}
          singleOptionFunction={(id) => navigate(`/admin/match-stage/${id}/1`)}
        />
      )}
    </AdminLayout>
  );
};

export default AdminMatchesView;
