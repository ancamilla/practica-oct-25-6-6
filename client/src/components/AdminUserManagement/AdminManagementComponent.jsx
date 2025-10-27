import TableComponent from '../TableComponent.jsx';
import BreadcrumbElement from '../Elements/BreadcrumbElement.jsx';
import ModalElement from '../Elements/ModalElement.jsx';
import { useEffect, useState } from 'react';
import ButtonElement from '../Elements/ButtonElement.jsx';
import InputElement from '../Elements/InputElement.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import 'react-toastify/dist/ReactToastify.css';
import DropdownInputElement from '../Elements/DropdownInputElement.jsx';
import { toast } from 'react-toastify';

const AdminManagementComponent = () => {
  // hooks
  // selected
  const [selectedEditAdmin, setSelectedEditAdmin] = useState({
    name: null,
    lastName: null,
    status: null,
    email: null
  });
  const [selectedAdminInvitation, setSelectedAdminInvitation] = useState({
    email: null,
    name: null
  });
  // modal
  const [isInvitationModalOpen, setIsInvitationModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  // data
  const [admin, setAdmins] = useState([]);
  // error
  const [selectedAdminInvitationError, setSelectedAdminInvitationError] = useState({
    email: false,
    name: false
  });

  useEffect(() => {
    fetchArtAndServices();
  }, []);

  // functions

  const fetchArtAndServices = async () => {
    const { error, data, msg } = await axiosResponse({ url: '/profiles/get-type/1' });

    if (!error) {
      const transformedData = data.map((admin) => ({
        id: admin.id,
        name: admin.name,
        email: admin.email == null ? '-' : admin.email,
        status: admin.profileStatus.name,
        actions: [(e) => handleOpenModal(e)],
        noAction: admin.noAction
      }));

      setAdmins(transformedData);
    } else {
      console.error(msg);
    }
  };

  const handleSendInvitation = async () => {
    const { name, email } = selectedAdminInvitation;
    var validationError = false;

    setSelectedAdminInvitationError({ email: false, name: false });

    if (!name || name == '') {
      setSelectedAdminInvitationError((prev) => ({ ...prev, name: true }));
      validationError = true;
    }
    if (!email || email == '') {
      setSelectedAdminInvitationError((prev) => ({ ...prev, email: true }));
      validationError = true;
    }

    if (validationError) {
      return;
    }

    const { error, msg } = await axiosResponse({
      url: `/profiles/send-invitation`,
      method: 'post',
      body: selectedAdminInvitation
    });

    if (!error) {
      toast.success('Usuario invitado', { position: 'bottom-right' });
      fetchArtAndServices();
      setIsInvitationModalOpen(false);
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };

  const handleEditAdmin = async () => {
    const selectedStatus = statusOptions.find(
      (option) => option.name === selectedEditAdmin?.status
    );
    const profileStatusId = selectedStatus ? selectedStatus.id : null; // Si no lo encuentra, devuelve null

    const body = {
      name: selectedEditAdmin?.name,
      lastName: selectedEditAdmin?.lastName,
      email: selectedEditAdmin?.email, // Cambiado para usar email en lugar de name
      profileStatusId: profileStatusId // Enviamos el id correspondiente
    };

    const { error, msg } = await axiosResponse({
      url: `/profiles/update/${selectedEditAdmin?.id}`,
      method: 'put',
      body
    });

    if (!error) {
      toast.success('Usuario editado correctamente', { position: 'bottom-right' });
      setIsEditModalOpen(false);
      fetchArtAndServices();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };

  const handleEditNameChange = (newValue) => {
    setSelectedEditAdmin((prev) => ({ ...prev, name: newValue }));
  };
  const handleEditStatusChange = (newValue) => {
    setSelectedEditAdmin((prev) => ({ ...prev, status: newValue }));
  };
  const handleInvitationNameChange = (newValue) => {
    setSelectedAdminInvitation((prev) => ({ ...prev, name: newValue.target.value }));
  };
  const handleInvitationEmailChange = (newValue) => {
    setSelectedAdminInvitation((prev) => ({ ...prev, email: newValue.target.value }));
  };

  const handleOpenModal = (e) => {
    setSelectedEditAdmin(e);
    setIsEditModalOpen(true);
  };

  const columns = [
    { header: 'Id', accessor: 'id', sortable: true, align: 'right' },
    { header: 'Nombre', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Correo', accessor: 'email', sortable: true, align: 'left' },
    { header: 'Estado', accessor: 'status', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Editar usuario'],
      sortable: true,
      align: 'right'
    }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/admin/dashboard' },
    { label: 'Usuarios', href: '/admin/users' },
    { label: 'Administradores', href: '/admin/users/admins' }
  ];

  const statusOptions = [
    { id: 1, name: 'Activo' },
    { id: 2, name: 'Inactivo' }
  ];

  return (
    <div>
      <BreadcrumbElement items={breadcrumbs} />
      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Gestión de usuarios administradores
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Aquí gestiona los usuarios de rol administrador
            </p>
          </div>
          <ButtonElement
            text="Invitar administrador"
            variant="green"
            icon="invitation"
            onClick={() => setIsInvitationModalOpen(true)}
            className="mt-4 sm:mt-0 sm:ml-4 w-full sm:w-auto"
          />
        </div>
      </div>

      <TableComponent
        searchColumns={['name', 'email', 'status']}
        advanced
        pagination
        rowsPerPage={8}
        columns={columns}
        rows={admin}
        options
      />
      {/* Toasts */}
      {/* <ToastContainer /> */}
      {/* Modales */}
      <ModalElement
        isOpen={isInvitationModalOpen}
        closeModal={() => setIsInvitationModalOpen(false)}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Invitar usuario"
        continueFunction={handleSendInvitation}
        cancelButton
        continueButton
        title="Invitar nuevo Administrador"
        subtitle="Completa la siguiente información para enviar una invitación."
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese nombre del Administrador General"
            name="firstName"
            placeholder="Nombre del usuario"
            error={selectedAdminInvitationError.name}
            errorMessage="Nombre no válido"
            required
            onChange={handleInvitationNameChange}
          />
          <InputElement
            type="text"
            label="Ingrese email del Administrador General"
            name="email"
            placeholder="Email del usuario"
            error={selectedAdminInvitationError.email}
            errorMessage="Correo no válido"
            required
            onChange={handleInvitationEmailChange}
          />
        </div>
      </ModalElement>
      <ModalElement
        isOpen={isEditModalOpen}
        closeModal={() => setIsEditModalOpen(false)}
        continueFunction={handleEditAdmin}
        cancelButton
        continueButton
        title="Editar a un administrador"
        subtitle="Edita la siguiente información para modificar los datos de la persona."
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese email del Administrador General"
            name="email"
            placeholder="Email del usuario"
            disabled
            required
            value={selectedEditAdmin?.email}
            onChange={handleEditNameChange}
          />
          <DropdownInputElement
            options={statusOptions}
            label="Selecciona un estado"
            value={selectedEditAdmin?.status}
            required
            placeholder="Seleccione una opción"
            onChange={handleEditStatusChange}
            readonly={selectedEditAdmin?.status == 'Invitado' ? true : false}
          />
        </div>
      </ModalElement>
    </div>
  );
};

export default AdminManagementComponent;
