import { useEffect, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import InputElement from '../../components/Elements/InputElement.jsx';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import ClientLayout from '../../layouts/ClientLayout.jsx';
import MultiSelectElement from '../../components/Elements/MultiSelectElement.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import ServiceCharacteristicsComponent from '../../components/Client/NewRequeriment/ServiceCharacteristicsComponent.jsx';
import ServiceAddressComponent from '../../components/Client/NewRequeriment/ServiceAddressComponent.jsx';
import ServiceContactComponent from '../../components/Client/NewRequeriment/ServiceContactComponent.jsx';
import ServiceSectionDivider from '../../components/Client/NewRequeriment/ServiceSectionDivider.jsx';
import FileUploadComponent from '../../components/FileUploadComponent.jsx';
import { useUser } from '../../context/userContext.jsx';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, useParams } from 'react-router-dom';
import DatePickerComponent from '../../components/Elements/DatePickerComponent.jsx';
import CheckboxElement from '../../components/Elements/CheckboxElement.jsx';
import ModalElement from '../../components/Elements/ModalElement.jsx';

const ClientEditRequirementView = () => {
  // acordeones
  const [isGeneralInformatioOpen, setIsGeneralInformatioOpen] = useState(false);
  const [isRequirementDetailOpen, setIsRequirementDetailOpen] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(false);

  //data
  const [artAndServices, setArtAndServices] = useState([]);
  const [activeCommision, setActiveCommision] = useState(null);
  const [artistActiveCommision, setArtistActiveCommision] = useState(null);
  const [intialAwardDate, setInitialAwardDate] = useState(null);
  // tipo general info
  const [selectedReqName, setSelectedReqName] = useState('');
  const [selectedReqDesc, setSelectedReqDesc] = useState('');
  // tipo servicio
  const [selectedServices, setSelectedServices] = useState([]);
  // caracteristicas
  const [serviceCharacteristics, setServiceCharacteristics] = useState([]);
  const [serviceCharacteristicsData, setServiceCharacteristicsData] = useState({});
  // newData
  const [contactInfo, setContactInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [initialcontactInfo, setInitialContactInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [addressInfo, setAddressInfo] = useState({ region: null, commune: null, address: null });
  const [InitialaddressInfo, setInitialAddressInfo] = useState(null);
  const [intialserviceCharacteristicsData, setIntialServiceCharacteristicsData] = useState(null);
  const [estimatedDate, setEstimatedDate] = useState('');
  const [budgetInfo, setbudgetInfo] = useState('');
  const [files, setFiles] = useState([]);
  const [considerations, setConsiderations] = useState('');
  const [awardDate, setAwardDate] = useState('');
  // modales
  const [isInvitationModalOpen, setIsInvitationModalOpen] = useState(false);

  //errores
  const [errors, setErrors] = useState({});
  const [disableCreateButton, setDisableCreateButton] = useState(false);
  //loading
  const [loading, setLoading] = useState(false);

  // Checkbox

  const [check, setChecked] = useState(false);

  const { user } = useUser();

  useEffect(() => {
    setLoading(true);
    fetchRequirement();
    fetchArtAndServices();
    fetchActiveCommision();
    fetchArtistActiveCommision();
    setLoading(false);
  }, []);

  // ************ Fetch Functions ************

  const navigate = useNavigate();
  const { requirementId } = useParams();

  const fetchRequirement = async () => {
    try {
      const { error, data } = await axiosResponse({
        url: `/requirements/get-one/${requirementId}`
      });

      if (!error) {
        setSelectedReqName(data.name);
        setSelectedReqDesc(data.description);
        setConsiderations(data.considerations);

        setInitialContactInfo({
          name: data.nameContact,
          phone: data.phoneContact,
          email: data.emailContact
        });

        setContactInfo({
          name: data.nameContact,
          phone: data.phoneContact,
          email: data.emailContact
        });
        setInitialAwardDate(data.awardDate);
        setAwardDate(data.awardDate);
        setAddressInfo({
          region: [data.regionName],
          commune: [data.communeName],
          address: data.address
        });

        setInitialAddressInfo({
          region: [data.regionName],
          commune: [data.communeName],
          address: data.address
        });

        setFiles(data.files);

        const char = data.requirementCharacteristics.map((char) => ({
          id: char.characteristic.id,
          characteristicsId: char.characteristic.id,
          characteristics: char.characteristic
        }));

        const resChar = data.requirementCharacteristics.map((char) => ({
          characteristicsId: char.characteristic.id,
          value:
            char.characteristic.type === 1 || char.characteristic.type === 2
              ? char.response
                  .replace(/[{}]/g, '')
                  .split('","')
                  .map((item) => item.replace(/"/g, ''))
              : char.response, // Si no es tipo 1 o 2, deja el valor tal cual
          type: char.characteristic.type
        }));

        setIntialServiceCharacteristicsData(resChar);
        setEstimatedDate(data.estimatedTime);
        setServiceCharacteristics(char || []);

        setSelectedServices([data.serviceId]);
        const budgetInfo = data.budget.toLocaleString('es-CL');
        setbudgetInfo(budgetInfo);

        // setSelectedServices([data.description]);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };

  const fetchArtAndServices = async () => {
    try {
      const { error, data } = await axiosResponse({ url: '/art-services/all' });

      if (!error) {
        setArtAndServices(data);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };

  const fetchActiveCommision = async () => {
    try {
      const { error, data } = await axiosResponse({ url: '/commisions/get-active' });

      if (!error) {
        setActiveCommision(data);
      }
    } catch (error) {
      console.error('Error al obtener la comision activa:', error);
    }
  };
  const fetchArtistActiveCommision = async () => {
    try {
      const { error, data } = await axiosResponse({ url: '/commisions/artist/get-active' });

      if (!error) {
        setArtistActiveCommision(data);
      }
    } catch (error) {
      console.error('Error al obtener la comision activa:', error);
    }
  };

  // ************ Handle OnChange Functions ************

  const handleServiceChange = (selectedServiceIds) => {
    setSelectedServices(selectedServiceIds);
    const selectedCharacteristics = [];
    selectedServiceIds.forEach((serviceId) => {
      const service = artAndServices
        .flatMap((art) => art.services)
        .find((service) => service.id === serviceId);

      if (service && service.mandatoryCharacteristics) {
        selectedCharacteristics.push(...service.mandatoryCharacteristics);
      }
    });
    setServiceCharacteristics(selectedCharacteristics);
    setResetTrigger((prev) => !prev);
    // selectedCharacteristics([]);
    setServiceCharacteristicsData([]);

    setErrors({});

    selectedCharacteristics.map((char) => {
      if (char.characteristics.type == 1 || char.characteristics.type == 2) {
        handleCharacteristicChange(char.characteristics.id, []);
      } else {
        handleCharacteristicChange(char.characteristics.id, '');
      }
    });
  };

  const handleDateChange = (date) => {
    const jsDate = new Date(date);
    const formattedDate = jsDate.toISOString();
    setAwardDate(formattedDate);
  };

  const handleReqNameChange = (e) => {
    setSelectedReqName(e.target.value);
  };

  const handleReqDescChange = (e) => {
    setSelectedReqDesc(e.target.value);
  };

  const handleCharacteristicChange = (characteristicId, value) => {
    setServiceCharacteristicsData((prevData) => {
      // Asegúrate de que prevData es un arreglo
      const data = Array.isArray(prevData) ? prevData : [];

      // Verificar si ya existe la respuesta para el characteristicId
      const existingIndex = data.findIndex((item) => item.characteristicsId === characteristicId);

      let updatedData;
      if (existingIndex !== -1) {
        // Actualizar el valor existente
        updatedData = [...data];
        updatedData[existingIndex].response = value;
      } else {
        // Agregar una nueva entrada
        updatedData = [...data, { characteristicsId: characteristicId, response: value }];
      }

      return updatedData;
    });
  };

  const handleOnChangeFiles = (newFiles) => {
    setFiles(newFiles);
  };

  const handleContactChange = (updatedContact) => {
    setContactInfo(updatedContact);
  };

  // ************ Validation Functions ************

  const validateForm = () => {
    setErrors({});
    const newErrors = {};

    if (!selectedReqName || selectedReqName == '') {
      newErrors.reqName = true;
    }
    if (!selectedReqDesc || selectedReqDesc == '') {
      newErrors.reqDesc = true;
    }

    if (!budgetInfo || budgetInfo == '') {
      newErrors.budgetValue = true;
    }
    if (!addressInfo.region) {
      newErrors.regionName = true;
    }

    if (!addressInfo.commune) {
      newErrors.communeName = true;
    }
    if (!addressInfo.address) {
      newErrors.addressName = true;
    }

    if (!estimatedDate || estimatedDate == '') {
      newErrors.estimatedDate = true;
    }

    if (!selectedServices || selectedServices.length == 0) {
      newErrors.service = true;
    } else {
      var serviceCharacteristicsDataError = {};
      serviceCharacteristicsData.map((char) => {
        if (char.response == '' || char.response == [] || !char.response) {
          serviceCharacteristicsDataError[char.characteristicsId] = true;
        }
      });
      if (Object.keys(serviceCharacteristicsDataError).length != 0) {
        newErrors.serviceCharacteristicsData = serviceCharacteristicsDataError;
      }
    }

    if (!contactInfo.name || contactInfo.name == '') {
      newErrors.contactName = true;
    }
    if (!contactInfo.name || contactInfo.name == '') {
      newErrors.contactName = true;
    }
    if (!contactInfo.phone || contactInfo.phone == '') {
      newErrors.contactPhone = true;
    }
    if (!contactInfo.email || contactInfo.email == '') {
      newErrors.contactEmail = true;
    }
    if (!awardDate || awardDate == '') {
      newErrors.awardDate = true;
    }
    console.log('Errores: ', newErrors);
    setErrors(newErrors);

    if (Object.keys(newErrors).length != 0) {
      toast.error('Campos requeridos faltantes', { position: 'bottom-right' }); // este es el unico toast que s emuestra antes del error
      return;
    }

    return Object.keys(newErrors).length === 0;
  };

  // ************ CRUD function ************

  const handleEditRequeriment = async () => {
    const isValid = validateForm();

    setDisableCreateButton(true);

    if (isValid) {
      const body = {
        name: selectedReqName,
        description: selectedReqDesc,
        budget: parseInt(budgetInfo.replace(/\./g, ''), 10),
        estimatedTime: estimatedDate,
        considerations: considerations,
        nameContact: contactInfo.name,
        emailContact: contactInfo.email,
        phoneContact: contactInfo.phone,
        address: addressInfo.address,
        communeName: addressInfo.commune[0],
        regionName: addressInfo.region[0],
        serviceId: selectedServices[0],
        requirementStatusId: 1,
        awardDate: awardDate,
        isVisible: true,
        clientId: user.id,
        commisionId: activeCommision.id,
        artistCommisionId: artistActiveCommision.id,
        files: files,
        characteristicsResponses: serviceCharacteristicsData
      };

      const { error, msg } = await axiosResponse({
        url: `/requirements/edit/${requirementId}`,
        method: 'put',
        body
      });
      setDisableCreateButton(false);

      if (!error) {
        toast.success('Requerimiento editado correctamente', { position: 'bottom-right' });
        navigate('/own-requirements');
      } else {
        toast.error(msg, { position: 'bottom-right' });
        setDisableCreateButton(true);
      }
    } else {
      setDisableCreateButton(false);
    }
  };

  const servicesOptions = artAndServices
    .flatMap((art) => art.services)
    .map((service) => ({
      value: service.id,
      label: service.name
    }));

  const breadcrumbs = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Mis Requerimientos', href: '/own-requirements' },
    { label: 'Editar requerimiento' }
  ];

  if (loading) return <p></p>;

  return (
    <ClientLayout>
      <BreadcrumbElement items={breadcrumbs} />

      {/* {artAndServices?.map((arts) => arts.services.map((item) => <p key={item.id}>{item.name}</p>))} */}

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Editar Requerimiento
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Completa el siguiente formulario para editar el requerimiento.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-4 bg-white shadow-lg">
        <div
          className="flex justify-between mb-4 p-4 bg-aquaMarine items-center cursor-pointer"
          onClick={() => setIsGeneralInformatioOpen((prev) => !prev)}
        >
          <h4 className="text-md md:text-xl font-bold text-white tracking-wider">
            Información general
          </h4>
          {!isGeneralInformatioOpen ? (
            <MdOutlineKeyboardArrowDown color="white" size={32} />
          ) : (
            <MdOutlineKeyboardArrowUp color="white" size={32} />
          )}
        </div>
        <div
          className={`${isGeneralInformatioOpen ? 'flex' : 'hidden'} flex-col gap-4 md:gap-6 p-4`}
        >
          <div className="flex items-center w-full gap-2 opacity-50 uppercase text-xs tracking-wider">
            <span className="whitespace-nowrap">Información Básica</span>
            <div className="h-[1px] bg-secondaryLight w-full" />
          </div>
          <InputElement
            label="Nombre del requerimiento"
            type="text"
            placeholder="Nombre del requerimiento"
            required
            value={selectedReqName}
            onChange={handleReqNameChange}
            error={errors?.reqName}
            errorMessage="Nombre requerido"
          />
          <InputElement
            label="Descripción del requerimiento"
            type="textarea"
            placeholder="Descripción del requerimiento"
            cols="100"
            rows="10"
            required
            value={selectedReqDesc}
            onChange={handleReqDescChange}
            error={errors?.reqDesc}
            errorMessage="Descripción requerido"
          />
          <div className="flex items-center w-full gap-2 opacity-50 uppercase text-xs tracking-wider">
            <span className="whitespace-nowrap">Información del servicio</span>
            <div className="h-[1px] bg-secondaryLight w-full" />
          </div>

          <MultiSelectElement
            options={servicesOptions}
            value={selectedServices}
            onChange={handleServiceChange}
            placeholder="Tipo de servicio"
            disabled={false}
            label="Tipo de servicio"
            toggleClasses="bg-extraLight"
            dropdownClasses="border-dark"
            required
            isMultiple={false}
            error={errors?.service}
            errorMessage="Servicio requerido"
          />

          <div className="flex items-center w-full gap-2 opacity-50 uppercase text-xs tracking-wider">
            <span className="whitespace-nowrap">Características del servicio</span>
            <div className="h-[1px] bg-secondaryLight w-full" />
          </div>

          {selectedServices.length == 0 ? (
            <p className=" italic p-2 text-medium">
              Selecciona un tipo servicio para completar las características
            </p>
          ) : (
            <ServiceCharacteristicsComponent
              serviceCharacteristics={serviceCharacteristics}
              onCharacteristicChange={handleCharacteristicChange}
              values={intialserviceCharacteristicsData}
              error={errors?.serviceCharacteristicsData}
              loading={loading}
              resetTrigger={resetTrigger}
            />
          )}
        </div>
      </div>

      <div className="mb-8 bg-white shadow-lg">
        <div
          className="flex justify-between mb-4 p-4 bg-aquaMarine items-center cursor-pointer shadow-lg"
          onClick={() => setIsRequirementDetailOpen((prev) => !prev)}
        >
          <h4 className="text-md md:text-xl font-bold text-white tracking-wider">
            Detalles del requerimiento
          </h4>
          {!isRequirementDetailOpen ? (
            <MdOutlineKeyboardArrowDown color="white" size={32} />
          ) : (
            <MdOutlineKeyboardArrowUp color="white" size={32} />
          )}
        </div>
        <div
          className={`${isRequirementDetailOpen ? 'flex' : 'hidden'} flex-col gap-4 md:gap-6 p-4`}
        >
          <ServiceSectionDivider title="Presupuesto" />
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center gap-2 ">
              <div className="w-full">
                <InputElement
                  label="Presupuesto"
                  value={budgetInfo}
                  type="number"
                  placeholder="Presupuesto"
                  required
                  error={errors?.budgetValue}
                  errorMessage="Presupuesto requerido"
                  onChange={(e) => setbudgetInfo(e.target.value)}
                />
              </div>
              <div className="col-span-1 pt-6 ">CLP</div>
            </div>
            <p className="italic text-xs text-dark  opacity-80">
              El presupuesto corresponde al monto que se le pagará al artista por su servicio. Una
              vez que hagas match con un artista, te pediremos pagar este monto más la comisión de
              servicio, especificada en los términos y condiciones de creatimatch.
            </p>
          </div>

          <ServiceSectionDivider title="Lugar de ejecución" />
          <div className="w-full">
            <ServiceAddressComponent
              values={InitialaddressInfo}
              onRegionChange={(region) => setAddressInfo((prev) => ({ ...prev, region }))}
              onCommuneChange={(commune) => setAddressInfo((prev) => ({ ...prev, commune }))}
              onAdressChange={(address) => setAddressInfo((prev) => ({ ...prev, address }))}
              errors={errors}
            />
          </div>
          <ServiceSectionDivider title="Fechas y plazos del requerimiento" />

          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center gap-2 ">
                <div className="w-full">
                  <DatePickerComponent
                    value={intialAwardDate}
                    label="Fecha de adjudicación"
                    onDateChange={handleDateChange}
                    error={errors?.awardDate}
                  />
                </div>
              </div>
              <p className="italic text-xs text-dark  opacity-80">
                Esta es la fecha estimada en que nuestro cliente cerrará el proceso de postulación y
                hará match con el artista elegido
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center gap-2">
                <div className="w-full">
                  <InputElement
                    label="Plazo estimado de ejecución"
                    value={estimatedDate}
                    type="number"
                    placeholder="Plazo estimado de ejecución"
                    required
                    error={errors?.estimatedDate}
                    errorMessage="Fecha requerida"
                    onChange={(e) => setEstimatedDate(e.target.value)}
                  />
                </div>
                <div className="col-span-1 pt-6">Semanas</div>
              </div>
            </div>
          </div>
          <ServiceSectionDivider title="Información de contacto" />
          <div className="w-full">
            <ServiceContactComponent
              onContactChange={handleContactChange}
              errors={errors}
              values={initialcontactInfo}
            />
          </div>

          <ServiceSectionDivider title="Imágenes referenciales" />

          <FileUploadComponent
            label="Imágen de referencia del requerimiento"
            multiple={true}
            onChange={handleOnChangeFiles}
            allowedFileTypes={['image/png', 'image/jpeg', 'image/jpg']}
            readedFiles={files}
          />

          <ServiceSectionDivider title="Consideraciones" />
          <InputElement
            label="Consideraciones del Requerimiento"
            type="textarea"
            placeholder="Consideraciones del Requerimiento"
            value={considerations}
            onChange={(e) => setConsiderations(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-4 flex items-center justify-end">
        <CheckboxElement
          checkedData={check} // Ahora el estado se controla correctamente
          handleCheckboxChange={() => setChecked((prev) => !prev)}
          label=""
        />
        <p>
          He leído y acepto los{' '}
          <span
            onClick={() => setIsInvitationModalOpen(true)}
            className="underline hover:text-magenta cursor-pointer"
          >
            términos y condiciones
          </span>{' '}
          para publicar mi requerimiento.
        </p>
      </div>
      <div className="flex justify-end gap-2">
        <ButtonElement
          size="s"
          text="Cancelar y volver"
          variant="ghost"
          onClick={() => navigate('/own-requirements')}
        />
        <ButtonElement
          size="s"
          text="Editar requerimiento"
          onClick={() => handleEditRequeriment()}
          disabled={disableCreateButton || !check}
        />
      </div>
      <ModalElement
        isOpen={isInvitationModalOpen}
        closeModal={() => setIsInvitationModalOpen(false)}
        cancelBtnMessage="Cerrar"
        cancelButton
        title="Términos y Condiciones"
      >
        <p>Texto de términos y condiciones</p>
      </ModalElement>
      {/* <ToastContainer />x */}
    </ClientLayout>
  );
};

export default ClientEditRequirementView;
