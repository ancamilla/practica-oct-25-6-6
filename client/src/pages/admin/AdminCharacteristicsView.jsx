import { useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import InputElement from '../../components/Elements/InputElement.jsx';
import ModalElement from '../../components/Elements/ModalElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';
import { RxCross2 } from 'react-icons/rx';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { axiosResponse } from '../../helpers/responses.js';
import { useEffect } from 'react';
import MultiSelectElement from '../../components/Elements/MultiSelectElement.jsx';

const AdminCharacteristicsView = () => {
  const breadcrumbs = [
    { label: 'Dashboard', href: '/admin/dashboard' },
    { label: 'Características' }
  ];

  // modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // creacion
  const [newCharacteristic, setNewCharacteristic] = useState({
    name: null,
    options: null,
    type: []
  });
  const [characteristicType, setCharacteristicType] = useState([]);
  const [statusType, setStatusType] = useState([]);
  const [newOption, setNewOption] = useState('');
  const [options, setOptions] = useState([]);
  // data
  const [charactetistics, setCharactetistics] = useState([]);

  // edicion
  const [editCharacteristic, setEditCharacteristic] = useState({
    id: null,
    name: null,
    options: null,
    type: null,
    isActive: null,
    isActiveName: null
  });

  // error
  const [newCharacteristicError, setNewCharacteristicError] = useState({
    name: false,
    options: false,
    characteristicType: false
  });
  const [editCharacteristicError, setEditCharacteristicError] = useState({
    isActive: false,
    name: false,
    options: false,
    characteristicType: false
  });
  // viewStates
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllCharacteristics();
  }, []);

  const fetchAllCharacteristics = async () => {
    try {
      setLoading(true);

      const { error, data } = await axiosResponse({ url: '/characteristics/all' });

      if (!error) {
        const dataWithActions = data.map((item) => {
          const option = MultiSelectOptions.find((opt) => parseInt(opt.value, 10) === item?.type); // Busca el label basado en el typeId
          return {
            ...item,
            status: item.isActive === true ? 'Publico' : 'Oculto',
            typeName: option.label, // Si no encuentra el label, usa un valor predeterminado
            typeId: item.typeId,
            actions: [(e) => handleOpenEditModal(e)]
          };
        });
        setCharactetistics(dataWithActions);
      }
    } catch (error) {
      console.error('Error al obtener características:', error);
    } finally {
      setLoading(false);
    }
  };

  // CRUD functions

  const handlerCreateNewCharacteristic = async () => {
    const { name } = newCharacteristic;

    setNewCharacteristicError({ name: false, options: false });
    var validationError = false;

    if (!name || name == '') {
      setNewCharacteristicError((prev) => ({ ...prev, name: true }));
      validationError = true;
    }
    if (characteristicType == 1 || characteristicType == 2) {
      if (!options || options.length == 0) {
        setNewCharacteristicError((prev) => ({ ...prev, options: true }));
        validationError = true;
      }
    }
    if (!characteristicType || characteristicType.length == 0) {
      setNewCharacteristicError((prev) => ({ ...prev, characteristicType: true }));
      validationError = true;
    }

    if (validationError) return;

    const body = {
      name: newCharacteristic.name,
      option: options,
      type: parseInt(characteristicType, 10)
    };

    const { error, msg } = await axiosResponse({
      url: 'characteristics/create',
      method: 'post',
      body
    });

    if (!error) {
      toast.success('Característica creada correctamente', { position: 'bottom-right' });
      setIsCreateModalOpen(false);
      setOptions([]);
      setCharacteristicType([]);
      fetchAllCharacteristics();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };

  const handlerEditNewCharacteristic = async () => {
    const { name } = editCharacteristic;

    setEditCharacteristicError({ name: false, options: false });
    var validationError = false;

    if (!name || name == '') {
      setEditCharacteristicError((prev) => ({ ...prev, name: true }));
      validationError = true;
    }

    if (characteristicType == 1 || characteristicType == 2) {
      if (!options || options.length == 0) {
        setEditCharacteristicError((prev) => ({ ...prev, options: true }));
        validationError = true;
      }
    }

    if (!characteristicType || characteristicType.length == 0) {
      setEditCharacteristicError((prev) => ({ ...prev, characteristicType: true }));
      validationError = true;
    }

    if (validationError) {
      return;
    }

    const body = {
      name: editCharacteristic.name,
      option: options,
      type: parseInt(characteristicType, 10),
      isActive: statusType == 1 ? true : false
    };

    const { error, msg } = await axiosResponse({
      url: `characteristics/update/${editCharacteristic.id}`,
      method: 'put',
      body
    });

    if (!error) {
      toast.success('Característica editada correctamente', { position: 'bottom-right' });
      setIsEditModalOpen(false);
      setOptions([]);
      setCharacteristicType([]);
      fetchAllCharacteristics();
    } else {
      toast.error(msg, { position: 'bottom-right' });
    }
  };

  // option functions

  const handleAddOption = () => {
    if (!newOption.trim()) {
      toast.error(`Opción no válida`, { position: 'bottom-right' });

      return;
    }
    if (options.includes(newOption)) {
      toast.error(`Opción ya está en la lista`, { position: 'bottom-right' });

      return;
    }
    const opt = newOption;
    setNewOption('');
    setOptions((prev) => [...prev, opt]);
  };

  const handleDeleteOption = (optionToDelete) => {
    setOptions((prev) => prev.filter((option) => option !== optionToDelete));
    toast.error(`Se eliminó una opción`, { position: 'bottom-right' });
  };

  // handlers open and close Modal functions

  const handleOpenEditModal = (e) => {
    const transformedOptions = e.options.map((item) => item.name);

    setCharacteristicType(e.type.toString());
    const activeStatus = e.isActive ? '1' : '2';

    setStatusType(activeStatus);

    setEditCharacteristic({
      id: e.id,
      name: e.name,
      options: transformedOptions,
      isActive: e.isActive
    });

    setOptions(transformedOptions);
    setIsEditModalOpen(true);
  };

  const handleOpenCreateModal = () => {
    setNewCharacteristic({ name: null, options: null, type: [] });
    setCharacteristicType([]);
    setOptions([]);
    setIsCreateModalOpen(true);
  };

  // handler On Change functions

  const handleCreateNameChange = (e) => {
    const { name, value } = e.target;
    setNewCharacteristic((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditArtNameChange = (e) => {
    const { name, value } = e.target;
    setEditCharacteristic((prev) => ({
      ...prev,
      [name]: value // Actualiza dinámicamente el campo por su nombre
    }));
  };

  const MultiSelectOptions = [
    { value: '1', label: 'Selección Múltiple' },
    { value: '2', label: 'Selección única' },
    { value: '3', label: 'Input de Texto' },
    { value: '4', label: 'Input Numérico' }
  ];

  const characteristicStatus = [
    { value: '1', label: 'Publicado' },
    { value: '2', label: 'Oculto' }
  ];

  const columns = [
    { header: 'Id', accessor: 'id', sortable: true, align: 'right' },
    { header: 'Nombre', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Tipo', accessor: 'typeName', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'status', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Editar'],
      sortable: true,
      align: 'right'
    }
  ];

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Gestión de Características
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Aquí gestiona caracteristicas
            </p>
          </div>
          <ButtonElement
            size="m"
            text="Crear caracterÍstica"
            icon="invitation"
            onClick={handleOpenCreateModal}
          />
        </div>
      </div>

      <TableComponent
        columns={columns}
        rowsPerPage={5}
        pagination
        rows={charactetistics}
        options
        minimalistStyle
      />
      <ToastContainer />

      {/* Modal de creacion de nueva carcteristica */}
      <ModalElement
        isOpen={isCreateModalOpen}
        closeModal={() => setIsCreateModalOpen(false)}
        continueFunction={handlerCreateNewCharacteristic}
        cancelBtnMessage="Cancelar"
        continueBtnMessage="Crear nueva Característica"
        cancelButton
        continueButton
        title={'Crear nueva característica'}
        subtitle={'Completa la siguiente información para crear una nueva característica.'}
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese el nombre de la característica"
            name="name"
            placeholder="Nombre"
            error={newCharacteristicError.name}
            errorMessage="Nombre no válido"
            required
            onChange={handleCreateNameChange}
          />
          <MultiSelectElement
            options={MultiSelectOptions}
            value={characteristicType}
            onChange={(newValues) => setCharacteristicType(newValues)}
            placeholder="Tipo de Característica"
            disabled={false}
            label="Seleccione el tipo de característica"
            toggleClasses="bg-extraLight"
            dropdownClasses="border-dark"
            required
            isMultiple={false}
            error={newCharacteristicError.characteristicType}
            errorMessage="Tipo de característica requerido"
          />

          {(characteristicType == '1' || characteristicType == '2') && (
            <>
              <InputElement
                type="text"
                label="Ingrese una opción"
                name="option"
                required
                placeholder="Opción"
                error={newCharacteristicError.options}
                errorMessage="Opciones requeridas"
                value={newOption}
                onChange={(e) => setNewOption(e.target.value)}
                addBtn
                addFunction={handleAddOption}
              />

              <ul
                className={`max-h-[10rem] overflow-y-auto grid gap-2 ${
                  options.length > 10
                    ? 'grid-cols-3'
                    : options.length > 4
                    ? 'grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {options.map((option, index) => (
                  <li
                    key={index}
                    className="p-2 flex justify-between items-center border rounded-lg bg-extraLight"
                  >
                    <span>{option}</span>
                    <button
                      className="text-danger font-bold"
                      onClick={() => handleDeleteOption(option)}
                    >
                      <RxCross2 size={20} />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </ModalElement>

      {/* Modal de edicion carcteristica */}
      <ModalElement
        isOpen={isEditModalOpen}
        closeModal={() => setIsEditModalOpen(false)}
        continueFunction={handlerEditNewCharacteristic}
        cancelBtnMessage="Cancelar"
        continueBtnMessage="Editar Característica"
        cancelButton
        continueButton
        title={'Editar característica'}
        subtitle={'Completa la siguiente información para editar una característica.'}
      >
        <div className="mt-4 space-y-4">
          <InputElement
            type="text"
            label="Ingrese el nombre de la característica"
            name="name"
            placeholder="Nombre"
            required
            value={editCharacteristic.name}
            error={editCharacteristicError.name}
            errorMessage="Nombre no válido"
            onChange={handleEditArtNameChange}
          />
          <MultiSelectElement
            options={MultiSelectOptions}
            value={characteristicType}
            onChange={(newValues) => setCharacteristicType(newValues)}
            placeholder="Tipo de Característica"
            disabled={false}
            label="Seleccione el tipo de característica"
            toggleClasses="bg-extraLight"
            dropdownClasses="border-dark"
            required
            isMultiple={false}
            errorMessage="Tipo de caracteristica no válido"
            error={editCharacteristicError.characteristicType}
          />
          {(characteristicType == '1' || characteristicType == '2') && (
            <>
              <InputElement
                type="text"
                label="Ingrese una opción"
                name="option"
                error={editCharacteristicError.options}
                errorMessage="Opciones requeridas"
                placeholder="Opción"
                value={newOption}
                onChange={(e) => setNewOption(e.target.value)}
                addBtn
                addFunction={handleAddOption}
              />

              {/* Renderizado de las opciones dinámicas */}
              <ul
                className={`max-h-[10rem] overflow-y-auto grid gap-2 ${
                  options.length > 10
                    ? 'grid-cols-3'
                    : options.length > 4
                    ? 'grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {options.map((option, index) => (
                  <li
                    key={index}
                    className="p-2 flex justify-between items-center border rounded-lg bg-extraLight"
                  >
                    <span>{option}</span>
                    <button
                      className="text-danger font-bold"
                      onClick={() => handleDeleteOption(option)}
                    >
                      <RxCross2 size={20} />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          <MultiSelectElement
            options={characteristicStatus}
            value={statusType}
            onChange={(newValues) => setStatusType(newValues)}
            placeholder="Cambiar estado"
            disabled={false}
            label="Cambiar estado de la caractarística"
            toggleClasses="bg-extraLight"
            dropdownClasses="border-dark"
            required
            isMultiple={false}
            error={editCharacteristicError.isActive}
          />
        </div>
      </ModalElement>
    </AdminLayout>
  );
};

export default AdminCharacteristicsView;
