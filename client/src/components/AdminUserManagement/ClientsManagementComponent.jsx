import { useState } from 'react';
import BreadcrumbElement from '../Elements/BreadcrumbElement.jsx';
import TableComponent from '../TableComponent.jsx';
import ModalElement from '../Elements/ModalElement.jsx';
import InputElement from '../Elements/InputElement.jsx';
import DropdownInputElement from '../Elements/DropdownInputElement.jsx';
import { useEffect } from 'react';
import { axiosResponse } from '../../helpers/responses.js';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const ClientsManagementComponent = () => {
  // modal States
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  // data
  const [clients, setClients] = useState([]);

  // selected
  const [selectedEditClient, setSelectedEditClient] = useState({
    name: null,
    lastName: null,
    status: null,
    email: null
  });

  useEffect(() => {
    fetchArtAndServices();
  }, []);

  const navigate = useNavigate();

  // fetch Functions

  const fetchArtAndServices = async () => {
    const { error, data, msg } = await axiosResponse({ url: '/profiles/get-type/2' });

    if (!error) {
      const transformedData = data.map((client) => ({
        id: client.profiles.id,
        name: client.profiles.name,
        lastName: client.profiles.last_name,
        uid: client.profiles.uid,
        email: client.profiles.email,
        status: client.profiles.profileStatus.name,
        actions: [(e) => handleGotoProfile(e), (e) => handleOpenModal(e)]
      }));
      const sortedData = transformedData.sort((a, b) => a.id - b.id);

      setClients(sortedData);
    } else {
      console.error(msg);
    }
  };

  const handleGotoProfile = ({ uid }) => {
    navigate(`/admin/view-client/${uid}`);
  };

  // Crud Functions

  const handleEditClient = async () => {
    const selectedStatus = statusOptions.find(
      (option) => option.name === selectedEditClient?.status
    );
    const profileStatusId = selectedStatus ? selectedStatus.id : null;
    const body = {
      name: selectedEditClient?.name,
      lastName: selectedEditClient?.lastName,
      email: selectedEditClient?.email,
      profileStatusId: profileStatusId
    };
    const { error, msg } = await axiosResponse({
      url: `/profiles/update/${selectedEditClient?.id}`,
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

  // on Change functions

  const handleEditStatusChange = (newValue) => {
    setSelectedEditClient((prev) => ({ ...prev, status: newValue }));
  };

  const handleCreateNameChange = (e) => {
    const { name, value } = e.target;
    setSelectedEditClient((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOpenModal = (e) => {
    setSelectedEditClient(e);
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
      buttons: ['Ver Perfil', 'Editar Perfil'],
      sortable: true,
      align: 'right' // Nombres de los botones
    }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/admin/dashboard' },
    { label: 'Usuarios', href: '/admin/users' },
    { label: 'Clientes', href: '/admin/users/clients' }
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
              Gestión de usuarios Clientes{' '}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Aqui gestiona los usuarios de rol cliente{' '}
            </p>
          </div>
        </div>
      </div>

      <TableComponent
        searchColumns={['name', 'email', 'status']}
        advanced
        pagination
        rowsPerPage={6}
        columns={columns}
        rows={clients}
        options
      />
      <ToastContainer />
      <ModalElement
        isOpen={isEditModalOpen}
        closeModal={() => setIsEditModalOpen(false)}
        continueFunction={handleEditClient}
        cancelButton
        continueButton
        title="Editar a un Cliente"
        subtitle="Edita la siguiente información para modificar los datos de la persona."
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese email del Cliente"
            name="email"
            placeholder="Email del usuario"
            disabled
            required
            value={selectedEditClient?.email}
            onChange={handleCreateNameChange}
          />
          <InputElement
            type="text"
            label="Ingrese nombre del Cliente"
            name="name"
            placeholder="Nombre del cliente"
            required
            value={selectedEditClient?.name}
            onChange={handleCreateNameChange}
          />
          <InputElement
            type="text"
            label="Ingrese apellido del Cliente"
            name="lastName"
            placeholder="Apellido del cliente"
            value={selectedEditClient?.lastName}
            onChange={handleCreateNameChange}
          />
          <DropdownInputElement
            options={statusOptions}
            label="Selecciona un estado"
            value={selectedEditClient?.status}
            required
            placeholder="Seleccione una opción"
            onChange={handleEditStatusChange}
          />
        </div>
      </ModalElement>
    </div>
  );
};

export default ClientsManagementComponent;
