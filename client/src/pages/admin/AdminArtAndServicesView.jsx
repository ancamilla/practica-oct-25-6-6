import { useEffect, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import DropdownElement from '../../components/Elements/DropdownElement.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import ModalElement from '../../components/Elements/ModalElement.jsx';
import InputElement from '../../components/Elements/InputElement.jsx';
import { GithubPicker } from 'react-color';
import { hexToRgba } from '../../helpers/ColorTransform.js'; // Transformador de color
import BoxLoadingElement from '../../components/Elements/BoxLoadingElement.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import MultiSelectElement from '../../components/Elements/MultiSelectElement.jsx';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminLayout from '../../layouts/AdminLayout.jsx';

const AdminArtAndServicesView = () => {
  const breadcrumbs = [
    { label: 'Dashboard', href: '/admin/dashboard' },
    { label: 'Artes y servicios' }
  ];
  // modalStates
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNewServiceModalOpen, setIsNewServiceModalOpen] = useState(false);
  const [isEditServiceModalOpen, setIsEditServiceModalOpen] = useState(false);
  const [isEditArtModalOpen, setEditArtModalOpen] = useState(false);
  const [isDeleteArtModalOpen, setDeleteArtModalOpen] = useState(false);
  const [isDeleteServiceModalOpen, setDeleteServiceModalOpen] = useState(false);
  const [mandatoryCharacterisitcs, setMandatoryCharacteristics] = useState([]);
  // data
  const [artAndServices, setArtAndServices] = useState([]);
  const [characteristics, setCharacteristics] = useState([]);
  // data a modificar
  const [artToModify, setArtToModify] = useState({});
  const [serviceToModify, setServiceToModify] = useState({
    id: null,
    serviceName: null,
    artTypeId: null,
    mandatoryCharacterisitcs: null
  });

  //create
  const [newArt, setNewArt] = useState({ artName: null, color: null });
  const [newService, setNewService] = useState({
    serviceName: null,
    artTypeId: null,
    mandatoryCharacterisitcs: null
  });

  // view states
  const [isEditing, setIsEditing] = useState(false); // Estado para controlar si estamos editando un arte
  const [loading, setLoading] = useState(true);
  const [color, setColor] = useState('');
  // errors
  const [newArtError, setNewArtError] = useState({
    artName: false,
    color: false
  });
  const [newServiceError, setNewServiceError] = useState({
    serviceName: false,
    artTypeId: false,
    mandatoryCharacterisitcs: false
  });
  const [editServiceError, setEditServiceError] = useState({
    serviceName: false,
    artTypeId: false,
    mandatoryCharacterisitcs: false
  });

  // Cargar artes y servicios al montar el componente
  useEffect(() => {
    fetchAllCharacteristics();
    fetchArtAndServices();
  }, []);

  const fetchArtAndServices = async () => {
    try {
      setLoading(true);

      const { error, data } = await axiosResponse({ url: '/art-services/all' });

      if (!error) {
        const dataWithActions = data.map((item) => ({
          ...item,
          artName: item.name
        }));

        setArtAndServices(dataWithActions);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllCharacteristics = async () => {
    try {
      setLoading(true);

      const { error, data } = await axiosResponse({ url: '/characteristics/get-active' });

      if (!error) {
        const formatData = data.map((item) => ({
          ...item,
          value: item.id,
          label: item.name
        }));

        setCharacteristics(formatData);
      }
    } catch (error) {
      console.error('Error las características:', error);
    } finally {
      setLoading(false);
    }
  };

  // Manejar selección de color
  const handleNewColor = (event) => {
    const selectedColor = event.hex;

    if (isEditing) {
      setColor(selectedColor);
      setArtToModify((prev) => ({
        ...prev,
        color: selectedColor
      }));
    } else {
      setColor(selectedColor);
      setNewArt((prev) => ({
        ...prev,
        color: selectedColor
      }));
    }
  };

  const handleCloseModal = () => {
    setIsNewServiceModalOpen(false);
    setMandatoryCharacteristics([]);
  };

  const openArtEditModal = (art) => {
    setIsEditing(true);
    setEditArtModalOpen(true);
    setArtToModify(art);
    setColor(art.color); // Establecemos el arte a modificar
  };

  const openArtDeleteModal = (art) => {
    setDeleteArtModalOpen(true);
    setArtToModify(art);
  };

  const openServiceNewModal = (art) => {
    setNewService((prev) => ({ ...prev, artTypeId: art?.id }));
    setIsNewServiceModalOpen(true);
  };

  const openServiceEditModal = (service, id) => {
    const characteristicIds = service?.mandatoryCharacteristics.map(
      (item) => item.characteristicId
    );
    setMandatoryCharacteristics(characteristicIds);
    const EddittingService = {
      id: service.id,
      serviceName: service.name,
      artTypeId: id
    };
    setIsEditServiceModalOpen(true);
    setServiceToModify(EddittingService);
  };
  const openServiceDeleteModal = (service) => {
    setDeleteServiceModalOpen(true);
    setServiceToModify(service);
  };

  const handleCreateNewArt = async () => {
    const { artName, color } = newArt;

    setNewArtError({ artName: false, color: false });
    var validationError = false;

    if (!artName || artName == '') {
      setNewArtError((prev) => ({ ...prev, artName: true }));
      validationError = true;
    }
    if (!color || color == '') {
      setNewArtError((prev) => ({ ...prev, color: true }));
      validationError = true;
    }

    if (validationError) {
      return;
    }

    const { error, msg } = await axiosResponse({
      url: '/art-services/create',
      method: 'post',
      body: newArt
    });

    if (!error) {
      toast.success('Nuevo arte creado correctamente', { position: 'bottom-right' });
      setColor('');
      setIsModalOpen(false);
      fetchArtAndServices();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }

    setIsEditing(false);
    setArtToModify(null);
    setNewArt({ artName: null, color: null });
    setColor('');
  };

  // Funciones de prueba para acciones
  const handleEditArt = async () => {
    const { error, msg } = await axiosResponse({
      url: `/art-services/update/${artToModify?.id}`,
      method: 'put',
      body: artToModify
    });
    if (!error) {
      toast.success('Arte editado correctamente', { position: 'bottom-right' });
      setEditArtModalOpen(false);
      fetchArtAndServices();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
    setIsEditing(false);
    setArtToModify(null);
    setNewArt({ artName: null, color: null });
    setColor('');
  };
  const handleDeleteArt = async () => {
    const { error, msg } = await axiosResponse({
      url: `/art-services/delete/${artToModify?.id}`,
      method: 'delete'
    });
    if (!error) {
      toast.success('Arte eliminado correctamente', { position: 'bottom-right' });
      setDeleteArtModalOpen(false);
      fetchArtAndServices();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };

  const handleCreateService = async () => {
    const { serviceName } = newService;

    setNewServiceError({ serviceName: false, mandatoryCharacterisitcs: false });
    var validationError = false;

    if (!serviceName || serviceName == '') {
      setNewServiceError((prev) => ({ ...prev, serviceName: true }));
      validationError = true;
    }
    if (!mandatoryCharacterisitcs || mandatoryCharacterisitcs.length == 0) {
      setNewServiceError((prev) => ({ ...prev, mandatoryCharacterisitcs: true }));
      validationError = true;
    }

    if (validationError) return;

    const body = {
      serviceName: newService.serviceName,
      artTypeId: newService.artTypeId,
      characteristicId: mandatoryCharacterisitcs
    };

    const { error, msg } = await axiosResponse({
      url: '/art-services/create-service',
      method: 'post',
      body
    });
    if (!error) {
      toast.success('Servicio creado correctamente', { position: 'bottom-right' });
      setMandatoryCharacteristics([]);
      setIsNewServiceModalOpen(false);
      fetchArtAndServices();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };

  const handleCloseEditServiceModal = () => {
    setIsEditServiceModalOpen(false);
    setMandatoryCharacteristics([]);
  };

  const handleEditService = async () => {
    const { serviceName } = serviceToModify;

    setEditServiceError({ serviceName: false, mandatoryCharacterisitcs: false });
    var validationError = false;

    if (!serviceName || serviceName == '') {
      setEditServiceError((prev) => ({ ...prev, serviceName: true }));
      validationError = true;
    }
    if (!mandatoryCharacterisitcs || mandatoryCharacterisitcs.length == 0) {
      setEditServiceError((prev) => ({ ...prev, mandatoryCharacterisitcs: true }));
      validationError = true;
    }

    if (validationError) return;

    const body = {
      serviceName: serviceToModify.serviceName,
      artTypeId: serviceToModify.artTypeId,
      characteristicId: mandatoryCharacterisitcs
    };

    const { error, msg } = await axiosResponse({
      url: `/art-services/update-service/${serviceToModify.id}`,
      method: 'put',
      body
    });
    if (!error) {
      toast.success('Servicio editado correctamente', { position: 'bottom-right' });
      setMandatoryCharacteristics([]);
      setIsEditServiceModalOpen(false);
      fetchArtAndServices();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };

  const handleDeleteService = async () => {
    const { error, msg } = await axiosResponse({
      url: `/art-services/delete-service/${serviceToModify?.id}`,
      method: 'delete'
    });
    if (!error) {
      toast.success('Servicio eliminado correctamente', { position: 'bottom-right' });
      setDeleteServiceModalOpen(false);
      fetchArtAndServices();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };
  // OnChangeFunctions

  const handleEditArtNameChange = (e) => {
    const { name, value } = e.target;
    setArtToModify((prev) => ({
      ...prev,
      [name]: value // Actualiza dinámicamente el campo por su nombre
    }));
  };

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Gestión de artes y servicios{' '}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Crea y gestiona las artes y los servicios. Estos definirán la estructura que tendrápan
              los requerimientos de clientes.{' '}
            </p>
          </div>
          <ButtonElement
            size="m"
            text="Crear nuevo arte"
            icon="invitation"
            isOpen={isModalOpen}
            closeModal={() => setIsModalOpen(false)}
            onClick={() => setIsModalOpen(true)}
          />
        </div>
      </div>

      {/* Mostrar estado de carga */}
      {loading ? (
        <BoxLoadingElement height="h-36" columns={3} />
      ) : (
        <div className="space-y-4">
          {artAndServices.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {artAndServices.map((art, index) => (
                <div key={index} className="p-4  rounded-lg shadow-lg">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg md:text-xl font-semibold">{art.name}</h3>
                    <DropdownElement
                      text="Opciones"
                      size="xl"
                      options={[
                        {
                          name: 'Editar',
                          action: () => openArtEditModal(art),
                          labelAlign: 'right'
                        },
                        {
                          name: 'Eliminar',
                          action: () => openArtDeleteModal(art),
                          labelAlign: 'right'
                        }
                      ]}
                    />
                  </div>
                  <ul className="mt-2 space-y-2">
                    {art?.services.map((service) => (
                      <li
                        key={service.id}
                        className="text-dark pl-4 flex justify-between items-center"
                      >
                        <div className="flex gap-2 items-center">
                          <div className="w-2 h-2 rounded-full mr-2 transition-colors duration-200  bg-aquaMarine"></div>
                          <p className="text-sm md:text-base">{service.name}</p>
                        </div>
                        <DropdownElement
                          size="m"
                          options={[
                            {
                              name: 'Editar',
                              action: () => openServiceEditModal(service, art.id)
                            },
                            { name: 'Eliminar', action: () => openServiceDeleteModal(service) }
                          ]}
                        />
                      </li>
                    ))}
                  </ul>
                  <div className="w-full flex justify-center mt-2">
                    <ButtonElement
                      size="m"
                      text="Agregar nuevo Servicio"
                      variant="green"
                      icon="invitation"
                      onClick={() => openServiceNewModal(art)}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 mt-20 border border-medium text-center">
              <h3 className="font-semibold text-xl md:text-2xl lg:text-3xl mb-4">
                Crea tu primer arte
              </h3>
              <ButtonElement
                size="m"
                text="Crear arte"
                icon="invitation"
                isOpen={isModalOpen}
                closeModal={() => setIsModalOpen(false)}
                onClick={() => setIsModalOpen(true)}
                className="text-sm md:text-base"
              />
            </div>
          )}
        </div>
      )}

      <ToastContainer />

      {/* Modal */}
      <ModalElement
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        continueFunction={handleCreateNewArt}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Crear nuevo arte"
        cancelButton
        continueButton
        title="Crear nuevo arte"
        subtitle="Completa la siguiente información para crear un nuevo arte."
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese el nombre del arte"
            name="name"
            placeholder="Nombre"
            required
            onChange={(e) => setNewArt((prev) => ({ ...prev, artName: e.target.value }))}
            error={newArtError.artName}
            errorMessage="Nombre no válido"
          />

          <div>
            <label className="text-sm block font-medium text-dark dark:text-white">
              <div className="flex justify-between">
                <div className="flex">
                  <span className="flex items-center gap-1 mb-1">
                    Selecciona el color del arte
                    <span className="text-danger">*</span>
                  </span>
                  {newArtError.color && (
                    <p className="ml-1 font-semibold text-danger dark:text-danger top-full">
                      Color no válido
                    </p>
                  )}
                </div>
                <span className="flex items-center gap-1 mb-1">Seleccionado</span>
              </div>
            </label>

            <div className="flex w-full mb-4 justify-between items-center">
              <GithubPicker
                color={color}
                onChange={handleNewColor}
                width="362px"
                colors={[
                  '#c0392b',
                  '#e74c3c',
                  '#9b59b6',
                  '#8e44ad',
                  '#f3afae',
                  '#2980b9',
                  '#3498db',
                  '#1abc9c',
                  '#16a085',
                  '#27ae60',
                  '#f1c40f',
                  '#f39c12',
                  '#e67e22',
                  '#d35400'
                ]}
                triangle="hide"
              />
              <div
                className="md:w-10 md:h-10 w-6 h-6 rounded-full mr-8"
                style={{ backgroundColor: color }}
              />
            </div>
          </div>
        </div>
      </ModalElement>
      <ModalElement
        isOpen={isEditArtModalOpen}
        closeModal={() => setEditArtModalOpen(false)}
        continueFunction={handleEditArt}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Editar arte"
        cancelButton
        continueButton
        title="Actualizar Arte"
        subtitle="Completa la siguiente información para modificar un arte."
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese el nombre del arte"
            name="artName"
            value={artToModify?.artName}
            onChange={handleEditArtNameChange}
            required
          />
          <div>
            <label className="text-sm block font-medium text-dark dark:text-white">
              <div className="flex justify-between">
                <div>
                  <span className="flex items-center gap-1 mb-1">
                    Selecciona el color del arte
                    <span className="text-danger">*</span>
                  </span>
                </div>
                <span className="flex items-center gap-1 mb-1">Seleccionado</span>
              </div>
            </label>

            <div className="flex w-full mb-4 justify-between items-center">
              <GithubPicker
                color={color}
                onChange={handleNewColor}
                width="362px"
                colors={[
                  '#c0392b',
                  '#e74c3c',
                  '#9b59b6',
                  '#8e44ad',
                  '#f3afae',
                  '#2980b9',
                  '#3498db',
                  '#1abc9c',
                  '#16a085',
                  '#27ae60',
                  '#f1c40f',
                  '#f39c12',
                  '#e67e22',
                  '#d35400'
                ]}
                triangle="hide"
              />
              <div className="w-10 h-10 rounded-full mr-8" style={{ backgroundColor: color }} />
            </div>
          </div>
        </div>
      </ModalElement>
      <ModalElement
        isOpen={isDeleteArtModalOpen}
        closeModal={() => setDeleteArtModalOpen(false)}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Sí, Eliminar Arte"
        continueFunction={handleDeleteArt}
        cancelButton
        continueButton
        title="Eliminar Arte"
        subtitle={`Confirma la eliminación de ${artToModify?.artName}.`}
      >
        <p className="mt-4">
          Al eliminar un arte, este y todos sus servicios dejarán de estar disponibles para su
          selección en nuevos requerimientos.
        </p>
      </ModalElement>
      {/* modale de servicios */}
      <ModalElement
        isOpen={isNewServiceModalOpen}
        closeModal={handleCloseModal}
        continueFunction={handleCreateService}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Crear nuevo servicio"
        cancelButton
        continueButton
        title={'Crear nuevo servicio'}
        subtitle={'Completa la siguiente información para crear un nuevo servicio.'}
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese el nombre del servicio"
            name="name"
            placeholder="Nombre"
            error={newServiceError.serviceName}
            errorMessage="Nombre no válido"
            required
            onChange={(e) => setNewService((prev) => ({ ...prev, serviceName: e.target.value }))}
          />
          <div className="mb-4">
            <MultiSelectElement
              options={characteristics}
              value={mandatoryCharacterisitcs}
              onChange={(newValues) => setMandatoryCharacteristics(newValues)}
              placeholder="Caracteristicas"
              disabled={false}
              label="Selecciona las características"
              toggleClasses="bg-extraLight"
              dropdownClasses="border-dark"
              required
              isMultiple={true}
              error={newServiceError.mandatoryCharacterisitcs}
              errorMessage="Características requeridas"
            />
          </div>
        </div>
      </ModalElement>
      {/* editar modale de servicios */}
      <ModalElement
        isOpen={isEditServiceModalOpen}
        closeModal={handleCloseEditServiceModal}
        continueFunction={handleEditService}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Editar servicio"
        cancelButton
        continueButton
        title={'Editar Servicio'}
        subtitle={'Completa la siguiente información para editar el servicio.'}
      >
        <div className="mt-4 space-y-4">
          <div className="mt-4 space-y-4">
            <InputElement
              type="text"
              label="Ingrese el nombre del servicio"
              name="name"
              placeholder="Nombre"
              required
              value={serviceToModify.serviceName}
              onChange={(e) =>
                setServiceToModify((prev) => ({ ...prev, serviceName: e.target.value }))
              }
              error={editServiceError.serviceName}
              errorMessage="Nombre no válido"
            />
          </div>
          <div className="mb-4">
            <MultiSelectElement
              options={characteristics}
              value={mandatoryCharacterisitcs}
              onChange={(newValues) => setMandatoryCharacteristics(newValues)}
              placeholder="Caracteristicas"
              disabled={false}
              label="Selecciona las caracteristicas"
              toggleClasses="bg-extraLight"
              dropdownClasses="border-dark"
              required
              isMultiple={true}
              error={editServiceError.mandatoryCharacterisitcs}
              errorMessage="Caracteristicas requeridas"
            />
          </div>
        </div>
      </ModalElement>
      <ModalElement
        isOpen={isDeleteServiceModalOpen}
        closeModal={() => setDeleteServiceModalOpen(false)}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Sí, Eliminar Servicio"
        continueFunction={handleDeleteService}
        cancelButton
        continueButton
        title="Eliminar Servicio"
        subtitle={`Confirma la eliminación de ${setArtToModify?.serviceName}.`}
      >
        <p className="mt-4">
          Al eliminar un servicio, dejará de estar disponibles para su selección en nuevos
          requerimientos.
        </p>
      </ModalElement>
    </AdminLayout>
  );
};

export default AdminArtAndServicesView;
