/* eslint-disable react-hooks/exhaustive-deps */
import { useNavigate } from 'react-router-dom';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import ClientLayout from '../../layouts/ClientLayout.jsx';
import { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';
import { useUser } from '../../context/userContext.jsx';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';
import ModalElement from '../../components/Elements/ModalElement.jsx';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const ClientOwnRequirementsView = () => {
  const breadcrumbs = [{ label: 'Dashboard', href: '/dashboard' }, { label: 'Mis requerimientos' }];

  const { user } = useUser();

  const navigate = useNavigate();

  const [ownRequeriments, setOwnRequeriments] = useState([]);
  const [isBasicProfileCompleteModalOpen, setBasicProfileCompleteModalOpen] = useState(false);

  useEffect(() => {
    fetchOwnRequirements();
  }, []);

  const handleViewRequirement = ({ id }) => {
    navigate(`/view-requirement/${id}`);
  };

  const handleEditRequirement = ({ id }) => {
    navigate(`/edit/requirement/${id}`);
  };
  const handleChangeVisibiolityRequirement = async ({ id }) => {
    try {
      const { error } = await axiosResponse({
        url: `/requirements/change-status/${id}`,
        method: 'put'
      });

      if (!error) {
        toast.success('Visibilidad actualizada correctamente', { position: 'bottom-right' });
        fetchOwnRequirements();
      }
    } catch (error) {
      console.error('Error al actualizar el estado:', error);
    }
  };

  const fetchOwnRequirements = async () => {
    try {
      const { error, data } = await axiosResponse({ url: `/requirements/get-client/${user.id}` });

      if (!error) {
        const dataWithActions = data?.formatRequirement?.map((item) => ({
          ...item,
          awardDate: dayjs(item.awardDate).locale('es').format('D [de] MMMM [de] YYYY'),
          actions: [
            (e) => handleViewRequirement(e),
            (e) => handleChangeVisibiolityRequirement(e),
            (e) => handleEditRequirement(e)
          ]
        }));

        setOwnRequeriments(dataWithActions);
      }
    } catch (error) {
      console.error('Error al requerimientos del cliente:', error);
    }
  };

  const columns = [
    { header: 'Requerimiento', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Tipo de servicio', accessor: 'service', sortable: true, align: 'center' },
    { header: 'Visibilidad', accessor: 'isVisible', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'status', sortable: true, align: 'center' },
    { header: 'Fecha de adjudicación', accessor: 'awardDate', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver requerimiento', 'Editar visibilidad', 'Editar Requerimiento'],
      sortable: true,
      align: 'right'
    }
  ];

  const handleGoToCreateNew = () => {
    if (user && user.basicProfileComplete) {
      navigate('/new/requirement');
    } else {
      setBasicProfileCompleteModalOpen(true);
    }
  };

  return (
    <ClientLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Mis Requerimientos
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Revisa aquí tus requerimientos publicados.
            </p>
          </div>
          <ButtonElement
            text="Crear Requerimiento"
            variant="green"
            icon="invitation"
            onClick={handleGoToCreateNew}
            className="mt-4 sm:mt-0 sm:ml-4 w-full sm:w-auto"
          />
        </div>
      </div>

      <TableComponent
        searchColumns={['name', 'email', 'status']}
        advanced
        pagination
        rowsPerPage={6}
        columns={columns}
        rows={ownRequeriments}
        options
      />
      <ModalElement
        isOpen={isBasicProfileCompleteModalOpen}
        closeModal={() => setBasicProfileCompleteModalOpen(false)}
        continueFunction={() => navigate('/edit-profile')}
        cancelBtnMessage="Cancelar"
        continueBtnMessage="Ir a completar"
        cancelButton
        continueButton
        title={'Completa tu perfil'}
        subtitle={'Para crear un requerimiento primero debes completar tu información de perfil'}
      />
    </ClientLayout>
  );
};

export default ClientOwnRequirementsView;
