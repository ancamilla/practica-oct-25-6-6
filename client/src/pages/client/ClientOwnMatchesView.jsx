/* eslint-disable react-hooks/exhaustive-deps */
import { useNavigate } from 'react-router-dom';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import ModalElement from '../../components/Elements/ModalElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import ClientLayout from '../../layouts/ClientLayout.jsx';
import { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';
import { useUser } from '../../context/userContext.jsx';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import InputElement from '../../components/Elements/InputElement.jsx';
import FileUploadComponent from '../../components/FileUploadComponent.jsx';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const ClientOwnMatchesView = () => {
  const breadcrumbs = [{ label: 'Dashboard', href: '/dashboard' }, { label: 'Mis matches' }];
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { user } = useUser();

  const navigate = useNavigate();

  const [ownRequeriments, setOwnRequeriments] = useState([]);
  const [isBasicProfileCompleteModalOpen, setBasicProfileCompleteModalOpen] = useState(false);
  const [undoMatch, setUndoMatch] = useState(null);

  useEffect(() => {
    fetchOwnRequirements();
  }, []);

  const handleViewMatch = (id) => {
    navigate(`/match-stages/${id}`);
  };
  const handleUndoMatch = (id, name) => {
    setUndoMatch({ reqName: name, matchId: id });
    setIsModalOpen(true);
  };

  const fetchOwnRequirements = async () => {
    try {
      const { error, data } = await axiosResponse({ url: `/match/all-client/${user.id}` });

      if (!error) {
        const formatData = data.map((match) => ({
          ...match,
          awardDate: dayjs(match.awardDate).locale('es').format('D [de] MMMM [de] YYYY'),
          actions: [
            () => handleViewMatch(match.id),
            () => handleUndoMatch(match.id, match.requirementName)
          ]
        }));

        setOwnRequeriments(formatData);
      }
    } catch (error) {
      console.error('Error al obtener matches del cliente:', error);
    }
  };

  const columns = [
    { header: 'Requerimiento', accessor: 'requirementName', sortable: true, align: 'left' },
    { header: 'Tipo de servicio', accessor: 'serviceName', sortable: true, align: 'center' },
    { header: 'Presupuesto', accessor: 'budget', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'matchStatus', sortable: true, align: 'center' },
    { header: 'Fecha de adjudicación', accessor: 'awardDate', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver Match'],
      sortable: true,
      align: 'right'
    }
  ];

  return (
    <ClientLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Mis Matches
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Revisa aquí tus matches adjudicados.
            </p>
          </div>
        </div>
      </div>

      <TableComponent
        searchColumns={['requirementName', 'serviceName', 'matchStatus']}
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
      <ModalElement
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        continueFunction={() => navigate('/edit-profile')}
        cancelBtnMessage="Cancelar"
        continueBtnMessage="Ir a completar"
        cancelButton
        continueButton
        title={'Solicitud deshacer match'}
      >
        <h3>
          La solicitud de deshacer un match implica un proceso de revisión del caso por parte de
          creatimatch. Tu solicitud puede ser aceptada o rechazada. Para continuar con el proceso
          completa el siguiente formulario explicando tu caso.
        </h3>

        <div className="mt-4">
          <p className="text-xs font-bold opacity-40">Nombre del requerimiento</p>
          <div className="mb-2 flex gap-2 items-center">
            <p>{undoMatch?.reqName}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <InputElement
            type="text"
            label="Motivo"
            name="firstName"
            placeholder="Nombre del usuario"
            // error={selectedAdminInvitationError.name}
            errorMessage="Nombre no válido"
            required
            // onChange={handleInvitationNameChange}
          />
          <InputElement
            label="Descripción"
            type="text"
            cols="100"
            rows="20"
            required
            // value={description}
            // onChange={handleReqDescChange}
            errorMessage="Descripción requerido"
          />
          <FileUploadComponent
            label="Cargar imágenes referenciales"
            multiple={true}
            required
            // onChange={handleOnChangeFiles}
            allowedFileTypes={['image/png', 'image/jpeg', 'image/jpg']}
            // readedFiles={files}
          />
        </div>
      </ModalElement>
    </ClientLayout>
  );
};

export default ClientOwnMatchesView;
