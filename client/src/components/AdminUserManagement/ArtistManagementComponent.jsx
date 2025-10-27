import BreadcrumbElement from '../Elements/BreadcrumbElement.jsx';
import TableComponent from '../TableComponent.jsx';
import ModalElement from '../Elements/ModalElement.jsx';
import InputElement from '../Elements/InputElement.jsx';
import DropdownInputElement from '../Elements/DropdownInputElement.jsx';
import { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const ArtistManagementComponent = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  // data

  const statusOptions = [
    { id: 1, name: 'Activo' },
    { id: 2, name: 'Inactivo' }
  ];

  const navigate = useNavigate();

  // selected
  const [artists, setArtists] = useState([]);

  // selected
  const [selectedEditArtist, setSelectedEditArtist] = useState({
    name: null,
    lastName: null,
    status: null,
    email: null
  });

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    const { error, data, msg } = await axiosResponse({ url: '/profiles/get-type/3' });

    if (!error) {
      const transformedData = data.map((client) => ({
        id: client.profiles.id,
        name: client.profiles.name,
        lastName: client.profiles.last_name,
        uid: client.profiles.uid,
        email: client.profiles.email == null ? '-' : client.profiles.email,
        status: client.profiles.profileStatus.name,
        actions: [(e) => handleGotoProfile(e), (e) => handleOpenModal(e)]
      }));
      setArtists(transformedData);
    } else {
      console.error(msg);
    }
  };

  const handleEditStatusChange = (newValue) => {
    setSelectedEditArtist((prev) => ({ ...prev, status: newValue }));
  };

  const handleCreateNameChange = (e) => {
    const { name, value } = e.target;
    setSelectedEditArtist((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOpenModal = (e) => {
    setSelectedEditArtist(e);
    setIsEditModalOpen(true);
  };

  const handleGotoProfile = ({ uid }) => {
    navigate(`/admin/view-artist/${uid}`);
  };

  const handleEditArtist = async () => {
    const selectedStatus = statusOptions.find(
      (option) => option.name === selectedEditArtist?.status
    );
    const profileStatusId = selectedStatus ? selectedStatus.id : null;
    const body = {
      name: selectedEditArtist?.name,
      lastName: selectedEditArtist?.lastName,
      email: selectedEditArtist?.email,
      profileStatusId: profileStatusId
    };
    const { error, msg } = await axiosResponse({
      url: `/profiles/update/${selectedEditArtist?.id}`,
      method: 'put',
      body
    });
    if (!error) {
      toast.success('Usuario editado correctamente', { position: 'bottom-right' });
      setIsEditModalOpen(false);
      fetchArtists();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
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
    { label: 'Artistas', href: '/admin/users/artists' }
  ];

  return (
    <div>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Gestión de usuarios Artistas
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Aqui gestiona los usuarios de rol artista
            </p>
          </div>
        </div>
      </div>

      <TableComponent
        searchColumns={['name', 'email', 'status']}
        advanced
        columns={columns}
        pagination
        rows={artists}
        options
      />
      <ModalElement
        isOpen={isEditModalOpen}
        closeModal={() => setIsEditModalOpen(false)}
        continueFunction={handleEditArtist}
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
            value={selectedEditArtist?.email}
            onChange={handleCreateNameChange}
          />
          <InputElement
            type="text"
            label="Ingrese nombre del Cliente"
            name="name"
            placeholder="Nombre del cliente"
            required
            value={selectedEditArtist?.name}
            onChange={handleCreateNameChange}
          />
          <InputElement
            type="text"
            label="Ingrese apellido del Cliente"
            name="lastName"
            placeholder="Apellido del cliente"
            value={selectedEditArtist?.lastName}
            onChange={handleCreateNameChange}
          />
          <DropdownInputElement
            options={statusOptions}
            label="Selecciona un estado"
            value={selectedEditArtist?.status}
            required
            placeholder="Seleccione una opción"
            onChange={handleEditStatusChange}
          />
        </div>
      </ModalElement>
    </div>
  );
};

export default ArtistManagementComponent;
