/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import ServiceSectionDivider from '../../components/Client/NewRequeriment/ServiceSectionDivider.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import InputElement from '../../components/Elements/InputElement.jsx';
import MultiSelectElement from '../../components/Elements/MultiSelectElement.jsx';
import FileUploadComponent from '../../components/FileUploadComponent.jsx';
import { useUser } from '../../context/userContext.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { regions } from '../../helpers/regionData.js';
import ArtistLayout from '../../layouts/ArtistLayout.jsx';
import { countryOptions } from '../../helpers/countryData.js';

const ArtistEditProfileView = () => {
  const breadcrumbs = [
    { label: 'Dashboard', href: '/artist/dashboard' },
    { label: 'Mi Perfil', href: '/artist/my-profile' },
    { label: 'Edición de perfil' }
  ];

  const navigate = useNavigate();

  const [regionsOptions, setRegionsOptions] = useState([]);
  const [disableCreateButton, setDisableCreateButton] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('basic');

  const [userDetails, setUserDetails] = useState({
    profileId: null,
    name: '',
    lastName: '',
    email: '',
    phone: '',
    profileImage: [],
    bank: '',
    accountNumber: '',
    companyActive: false, // Por defecto, false
    typeAccount: '',
    rut: '',
    companyName: '',
    companyRut: '',
    styles: [],
    experience: '',
    regionCoverages: [],
    restrictions: '',
    twitterUrl: '',
    instagramUrl: '',
    facebookUrl: '',
    webUrl: '',
    files: [],
    specialities: '',
    nationality: '',
    previousWork: ''
  });
  const [errors, setErrors] = useState({
    name: false,
    lastName: false,
    email: false,
    phone: false,
    profileImage: false,
    bank: false,
    accountNumber: false,
    companyActive: false,
    typeAccount: false,
    rut: false,
    companyName: false,
    companyRut: false,
    styles: false,
    experience: false,
    regionCoverages: false,
    restrictions: false,
    twitterUrl: false,
    instagramUrl: false,
    facebookUrl: false,
    nationality: false,
    previousWork: false,
    files: false
  });

  const { user, updateUser } = useUser();

  useEffect(() => {
    fetchUserDetails();
    getRegionOptions();
  }, []);

  const getRegionOptions = async () => {
    const res = regions.map((region) => ({
      value: region.region,
      label: region.region
    }));
    setRegionsOptions(res);
  };

  const fetchUserDetails = async () => {
    try {
      const { error, data } = await axiosResponse({ url: `/artist/get-artist/${user.uid}` });

      if (!error) {
        if (data.profileImage == null) {
          data.profileImage = [];
        }
        let regionCoverageParsed = [];
        if (data.regionCoverages) {
          const formattedInput = data.regionCoverages.replace(/'/g, '"');
          regionCoverageParsed = JSON.parse(formattedInput);
        }
        let styleParsed = [];
        if (data.styles) {
          const formattedInput = data.styles.replace(/'/g, '"');
          styleParsed = JSON.parse(formattedInput);
        }

        let specialitiesParsed = [];
        if (data.specialities) {
          const formattedInput = data.specialities.replace(/'/g, '"');
          specialitiesParsed = JSON.parse(formattedInput);
        }

        setUserDetails({
          profileId: data.profileId,
          name: data.name,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          profileImage: data.profileImage || [],
          bank: data.bank ? [data.bank] : [''],
          typeAccount: data.typeAccount ? [data.typeAccount] : [''],
          accountNumber: data.accountNumber,
          companyActive: data.companyActive || false,
          companyName: data.companyName || '',
          companyRut: data.companyRut || '',
          rut: data.rut || '',
          styles: styleParsed,
          experience: data.experience,
          regionCoverages: regionCoverageParsed,
          restrictions: data.restrictions,
          twitterUrl: data.twitterUrl,
          facebookUrl: data.facebookUrl,
          instagramUrl: data.instagramUrl,
          specialities: specialitiesParsed,
          nationality: data.nationality ? [data.nationality] : [''],
          previousWork: data.previousWork,
          webUrl: data.webUrl,
          files: data.files || []
        });
        // if (!data.nationality) {
        //   handleInputChange('nationality', 'Chile');
        // }
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Error al obtener detalles de usuario:', error);
      setIsLoading(false);
    }
  };

  const handleEditClientProfile = async () => {
    setDisableCreateButton(true);
    // const isValid = validateForm();
    const { isValid, missingFields } = validateForm();

    if (isValid) {
      const body = {
        name: userDetails.name,
        lastName: userDetails.lastName,
        email: userDetails.email,
        phone: userDetails.phone,
        profileImage: userDetails.profileImage,
        bank: userDetails.bank && userDetails.bank[0] ? userDetails.bank[0] : null,
        accountNumber: userDetails.accountNumber || null,
        companyActive: userDetails.companyActive,
        companyName: userDetails.companyName,
        companyRut: userDetails.companyRut,
        typeAccount: userDetails.typeAccount && userDetails.typeAccount[0] ? userDetails.typeAccount[0] : null,
        rut: userDetails.rut || null,
        styles: JSON.stringify(userDetails.styles).replace(/"/g, "'"),
        regionCoverages: JSON.stringify(userDetails.regionCoverages).replace(/"/g, "'"),
        specialities: JSON.stringify(userDetails.specialities).replace(/"/g, "'"),
        experience: userDetails.experience,
        restrictions: userDetails.restrictions,
        twitterUrl: userDetails.twitterUrl,
        facebookUrl: userDetails.facebookUrl,
        instagramUrl: userDetails.instagramUrl,
        nationality: userDetails.nationality,
        previousWork: userDetails.previousWork,
        webUrl: userDetails.webUrl,
        files: userDetails.files
      };
      const { error, msg, data } = await axiosResponse({
        url: `/artist/update-artist/${userDetails.profileId}`,
        method: 'put',
        body
      });

      if (!error) {
        if (data.profileImage && typeof data.profileImage == 'string') {
          data.profileImage = [JSON.parse(data.profileImage)];
        }

        const userData = {
          id: data.updatedArtist.id,
          uid: data.updatedProfile.uid,
          profileId: data.updatedProfile.id,
          name: data.updatedProfile.name,
          lastName: data.updatedProfile.lastName,
          email: data.updatedProfile.email,
          roleId: 3,
          basicProfileComplete: true,
          profileImage: data.updatedProfile.profileImage,
          onBoardingComplete: true,
          acceptInitialModal: true,
          token: user.token
        };
        setDisableCreateButton(false);
        updateUser(userData);
        toast.success('Usuario editado correctamente', { position: 'bottom-right' });
        navigate('/artist/my-profile');
      } else {
        setDisableCreateButton(false);

        toast.error(msg, { position: 'bottom-right' });
      }
    } else {
      const formattedFields = missingFields.join(', ');
      const errorMessage = formattedFields
        ? `Campos requeridos faltantes: ${formattedFields}`
        : 'Campos requeridos faltantes';
      toast.error(errorMessage, { position: 'bottom-right' });
      setDisableCreateButton(false);
    }
  };

  const validateForm = () => {
    setErrors({});

    const newErrors = {};

    const missingFields = [];

    const fieldLabels = {
      name: 'Nombre',
      lastName: 'Apellido',
      email: 'Correo',
      phone: 'Teléfono',
      styles: 'Estilos de arte',
      regionCoverages: 'Cobertura de regiones',
      specialities: 'Especialidades',
     // files: 'Portafolio',
      experience: 'Experiencia',
      restrictions: 'Restricciones',
      nationality: 'País de origen',
      previousWork: 'Trabajos anteriores',
      companyName: 'Nombre de la empresa',
      companyRut: 'RUT de la empresa',
      //rut: 'RUT'
    };

    if (!userDetails.name || userDetails.name.trim() === '') {
      newErrors.name = true;
      missingFields.push(fieldLabels.name);
    }
    if (!userDetails.lastName || userDetails.lastName.trim() === '') {
      newErrors.lastName = true;
      missingFields.push(fieldLabels.lastName);
    }
    if (!userDetails.email || userDetails.email.trim() === '') {
      newErrors.email = true;
      missingFields.push(fieldLabels.email);
    }
    if (!userDetails.phone || userDetails.phone.trim() === '') {
      newErrors.phone = true;
      missingFields.push(fieldLabels.phone);
    }

    if (!userDetails.styles || userDetails.styles.length === 0) {
      newErrors.styles = true;
      missingFields.push(fieldLabels.styles);
    }
    if (!userDetails.regionCoverages || userDetails.regionCoverages.length === 0) {
      newErrors.regionCoverages = true;
      missingFields.push(fieldLabels.regionCoverages);
    }

    if (!userDetails.specialities || userDetails.specialities.length === 0) {
      newErrors.specialities = true;
      missingFields.push(fieldLabels.specialities);
    }
    /* if (!userDetails.files || userDetails.files.length === 0) {
      newErrors.files = true;
      missingFields.push(fieldLabels.files);
    } */

    if (!userDetails.experience || userDetails.experience.trim() === '') {
      newErrors.experience = true;
      missingFields.push(fieldLabels.experience);
    }
    if (!userDetails.restrictions || userDetails.restrictions.trim() === '') {
      newErrors.restrictions = true;
      missingFields.push(fieldLabels.restrictions);
    }

    if (!userDetails.nationality || userDetails.nationality.length === 0 || !userDetails.nationality[0]) {
      newErrors.nationality = true;
      missingFields.push(fieldLabels.nationality);
    }
    if (!userDetails.previousWork || userDetails.previousWork.trim() === '') {
      newErrors.previousWork = true;
      missingFields.push(fieldLabels.previousWork);
    }

    if (userDetails.companyActive) {
      if (!userDetails.companyName || userDetails.companyName.trim() === '') {
        newErrors.companyName = true;
        missingFields.push(fieldLabels.companyName);
      }
      if (!userDetails.companyRut || userDetails.companyRut.trim() === '') {
        newErrors.companyRut = true;
        missingFields.push(fieldLabels.companyRut);
      }
    } else if (
  activeTab === 'bank' &&
      (!userDetails.rut || userDetails.rut.trim() === '')
    ) {
      newErrors.rut = true;
      missingFields.push('RUT');
    }

    setErrors(newErrors);

    return {
      isValid: Object.keys(newErrors).length === 0,
      missingFields
    };
  };

  const handleInputChange = (field, value) => {
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [field]: value
    }));
  };
  const banks = [
    { value: 'Banco de Chile', label: 'Banco de Chile' },
    { value: 'Coopeuch', label: 'Coopeuch' },
    { value: 'Mercado Pago', label: 'Mercado Pago' },
    { value: 'Tenpo', label: 'Tenpo' },
    { value: 'Banco Estado', label: 'Banco Estado' },
    { value: 'Banco Internacional', label: 'Banco Internacional' },
    { value: 'Scotiabank Chile', label: 'Scotiabank Chile' },
    {
      value: 'Banco BCI (Banco de Crédito e Inversiones)',
      label: 'Banco BCI (Banco de Crédito e Inversiones)'
    },
    { value: 'Banco BICE', label: 'Banco BICE' },
    { value: 'HSBC Bank Chile', label: 'HSBC Bank Chile' },
    { value: 'Banco Santander-Chile', label: 'Banco Santander-Chile' },
    { value: 'Itaú Corpbanca', label: 'Itaú Corpbanca' },
    { value: 'Banco Security', label: 'Banco Security' },
    { value: 'Banco Falabella', label: 'Banco Falabella' },
    { value: 'Banco Ripley', label: 'Banco Ripley' },
    { value: 'Banco Consorcio', label: 'Banco Consorcio' },
    { value: 'Scotiabank Azul', label: 'Scotiabank Azul' },
    { value: 'Banco BTG Pactual Chile', label: 'Banco BTG Pactual Chile' }
  ];

  const accountTypes = [
    { value: 'Cuenta Vista', label: 'Cuenta Vista' },
    { value: 'Cuenta Corriente', label: 'Cuenta Corriente' },
    { value: 'Cuenta de Ahorro', label: 'Cuenta de Ahorro' }
  ];

  const specialitiesOptions = [
    { value: 'Pintor/a', label: 'Pintor/a' },
    { value: 'ilustrador/a', label: 'ilustrador/a' },
    { value: 'Acuarelista', label: 'Acuarelista' },
    { value: 'Retratista', label: 'Retratista' },
    { value: 'Dibujante', label: 'Dibujante' },
    { value: 'Mosaiquista', label: 'Mosaiquista' },
    { value: 'Muralista', label: 'Muralista' },
    { value: 'Fotógrafo/a', label: 'Fotógrafo/a' },
    { value: 'Escultor/a', label: 'Escultor/a' },
    { value: 'Grabador/a', label: 'Grabador/a' },
    { value: 'Artista digital', label: 'Artista digital' },
    { value: 'Diseñador', label: 'Diseñador' }
  ];

  const styles = [
    { value: 'Realismo', label: 'Realismo' },
    { value: 'Impresionismo', label: 'Impresionismo' },
    { value: 'Pop Art', label: 'Pop Art' },
    { value: 'Graffiti', label: 'Graffiti' },
    { value: 'Arte minimalista', label: 'Arte minimalista' },
    { value: 'Naturalismo', label: 'Naturalismo' },
    { value: 'Expresionismo', label: 'Expresionismo' },
    { value: 'Arte abstracto', label: 'Arte abstracto' },
    { value: 'Barroco', label: 'Barroco' },
    { value: 'Hiperrealismo', label: 'Hiperrealismo' },
    { value: 'Neoclásico', label: 'Neoclásico' },
    { value: 'Modernismo', label: 'Modernismo' },
    { value: 'Post impresionismo', label: 'Post impresionismo' },
    { value: 'Arte conceptual', label: 'Arte conceptual' }
  ];

  return (
    <ArtistLayout>
      <BreadcrumbElement items={breadcrumbs} />
      {isLoading ? (
        <div className="w-full h-[60vh] overflow-hidden flex justify-center items-center font-bold opacity-40 text-2xl">
          Cargando...
        </div>
      ) : (
        <>
          {' '}
          <div className="mb-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
              <div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
                  Edición de Perfil
                </h1>
                <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
                  Completa el siguiente formulario para actualizar tu perfil.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">

            
            {/* <div className="bg-white w-full shadow-lg rounded-md p-4 "> */}
            <div className="flex gap-2">
              <button
                type="button"
                className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === 'basic'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500'
                }`}
                onClick={() => setActiveTab('basic')}
              >
                Información general
              </button>
              <button
                type="button"
                className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === 'bank'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500'
                }`}
                onClick={() => setActiveTab('bank')}
              >
                Datos bancarios
              </button>
            </div>
            <div className={activeTab === 'basic' ? 'flex flex-col gap-2' : 'hidden'}>
              <div className="bg-white w-full shadow-lg rounded-md p-4 ">


              <div className="w-full flex flex-col gap-4">
                <ServiceSectionDivider title="Información básica" />
                <div className="grid grid-cols-3 gap-2">
                  <InputElement
                    label="Nombre"
                    required
                    value={userDetails.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    errorMessage="Nombre requerido"
                    error={errors.name}
                  />
                  <InputElement
                    label="Apellido"
                    required
                    value={userDetails.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    errorMessage="Apellido requerido"
                    error={errors.lastName}
                  />
                  <MultiSelectElement
                    placeholder="País de origen"
                    options={countryOptions}
                    label="País de origen"
                    isMultiple={false}
                    required
                    value={userDetails.nationality}
                    errorMessage="País de origen requerido"
                    onChange={(value) => handleInputChange('nationality', value)}
                    error={errors.nationality}
                  />
                </div>

                <FileUploadComponent
                  label="Imagen de Perfil"
                  multiple={false}
                  allowedFileTypes={['image/png', 'image/jpeg', 'image/jpg']}
                  onChange={(file) => handleInputChange('profileImage', file)}
                  readedFiles={userDetails.profileImage}
                />
              </div>
            </div>

            <div className="bg-white w-full shadow-lg rounded-md p-4">
              <div className="flex flex-col gap-2">
                <ServiceSectionDivider title="Información de contacto" />
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <InputElement
                      label="Correo"
                      type="email"
                      errorMessage="Correo requerido"
                      required
                      value={userDetails.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      error={errors.email}
                    />
                    <p className="italic text-xs text-dark  opacity-80">
                      Este correo será utilizado para todas las comunicaciones y notificaciones.
                      Asegúrate de que sea válido y esté correctamente escrito.
                    </p>
                  </div>
                  <InputElement
                    label="Teléfono"
                    type="tel"
                    errorMessage="Teléfono requerido"
                    required
                    value={userDetails.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    error={errors.phone}
                  />
                  <InputElement
                    label="Instagram"
                    type="text"
                    value={userDetails.instagramUrl}
                    onChange={(e) => handleInputChange('instagramUrl', e.target.value)}
                  />
                  <InputElement
                    label="Twitter"
                    type="text"
                    value={userDetails.twitterUrl}
                    onChange={(e) => handleInputChange('twitterUrl', e.target.value)}
                  />
                  <InputElement
                    label="Facebook"
                    type="text"
                    value={userDetails.facebookUrl}
                    onChange={(e) => handleInputChange('facebookUrl', e.target.value)}
                  />
                  <InputElement
                    label="Web"
                    type="text"
                    value={userDetails.webUrl}
                    onChange={(e) => handleInputChange('webUrl', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white w-full shadow-lg rounded-md p-4">
              <div className="flex flex-col gap-2">
                <ServiceSectionDivider title="Datos de Artista" />
                <div className="grid grid-cols-2 gap-2">
                  <MultiSelectElement
                    placeholder="Especialidades"
                    options={specialitiesOptions}
                    label="Especialidades"
                    errorMessage="Especialidades requerida"
                    isMultiple={true}
                    required
                    value={userDetails.specialities}
                    onChange={(value) => handleInputChange('specialities', value)}
                    error={errors.specialities}
                  />
                  <MultiSelectElement
                    placeholder="Seleccione uno o mas estilo"
                    options={styles}
                    errorMessage="Estilo requerida"
                    label="Estilos de arte"
                    isMultiple={true}
                    required
                    value={userDetails.styles}
                    onChange={(value) => handleInputChange('styles', value)}
                    error={errors.styles}
                  />
                  <InputElement
                    label="Años de experiencia"
                    errorMessage="Años de experiencia requerida"
                    type="number"
                    required
                    value={userDetails.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    error={errors.experience}
                  />

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center gap-2 ">
                      <div className="w-full">
                        <MultiSelectElement
                          placeholder="Cobertura"
                          options={regionsOptions}
                          errorMessage="Cobertura requerida"
                          label="Cobertura"
                          required
                          isMultiple={true}
                          value={userDetails.regionCoverages}
                          onChange={(value) => handleInputChange('regionCoverages', value)}
                          error={errors.regionCoverages}
                        />
                      </div>
                    </div>
                    <p className="italic text-xs text-dark  opacity-80">
                      Indica en qué regiones del país puedes prestar tus servicios
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center gap-2 ">
                      <div className="w-full">
                        <InputElement
                          label="Cantidad de proyectos previos"
                          type="number"
                          required
                          value={userDetails.previousWork}
                          onChange={(e) => handleInputChange('previousWork', e.target.value)}
                          error={errors.previousWork}
                        />
                      </div>
                    </div>
                    <p className="italic text-xs text-dark  opacity-80">
                      {`Indica la cantidad de proyectos, obras o servicios artísticos que vendiste durante todo el año pasado fuera de Creatimatch`}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center gap-2 ">
                      <div className="w-full">
                        <InputElement
                          label="Restricciones"
                          type="text"
                          required
                          value={userDetails.restrictions}
                          onChange={(e) => handleInputChange('restrictions', e.target.value)}
                          error={errors.restrictions}
                        />
                      </div>
                    </div>
                    <p className="italic text-xs text-dark  opacity-80">
                      {`Indica si tienes algún tipo de restricción o consideración que estimes importante
									en cuanto a la prestación de tus servicios, por ejemplo: "No disponible para
									trabajos en altura"`}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white w-full shadow-lg rounded-md p-4">
              <div className="flex flex-col gap-2">
                <ServiceSectionDivider title="Portafolio" />
              </div>
              <FileUploadComponent
                label="Carga de imagenes"
                multiple={true}
                onChange={(file) => handleInputChange('files', file)}
                allowedFileTypes={['image/png', 'image/jpeg', 'image/jpg']}
                readedFiles={userDetails.files}
                error={errors.files}
              />
            </div>
            </div>
            <div className={activeTab === 'bank' ? 'flex flex-col gap-2' : 'hidden'}>
              <div className="bg-white w-full shadow-lg rounded-md p-4">
                <div className="flex flex-col gap-2">
                  <ServiceSectionDivider title="Información bancaria" />
                  <p className="italic text-xs text-dark  opacity-80">
                    Utilizaremos esta información para realizar el pago de los servicios que ejecutes.
                    Asegúrate de registrar una cuenta que se encuentre activa.
                    (Puedes llenarlos mas tarde si lo deseas)
                  </p>
                  {/* Mostrar "Razón social" solo si es empresa */}
                  {userDetails.companyActive && (
                    <InputElement
                      label="Razón social"
                     // required
                      value={userDetails.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      error={errors.companyName}
                    />
                  )}
                  {/* Mostrar "Rut" solo si no es empresa */}
                  {!userDetails.companyActive && (
                    <InputElement
                      label="Rut"
                      value={userDetails.rut}
                     // required
                      isRut={true}
                      onChange={(e) => handleInputChange('rut', e.target.value)}
                      error={errors.rut}
                    />
                  )}
                  {/* Mostrar "Rut de empresa" solo si es empresa */}
                  {userDetails.companyActive && (
                    <InputElement
                     // required
                      label="Rut de empresa"
                      value={userDetails.companyRut}
                      onChange={(e) => handleInputChange('companyRut', e.target.value)}
                      error={errors.companyRut}
                    />
                  )}
                  <MultiSelectElement
                    placeholder="Seleccione un banco"
                    options={banks}
                    label="Banco"
                   // required
                    isMultiple={false}
                    value={userDetails.bank}
                    onChange={(value) => handleInputChange('bank', value)}
                    error={errors.bank}
                  />
                 <MultiSelectElement
                    placeholder="Seleccione un tipo de cuenta bancaria"
                    label="Tipo de cuenta bancaria"
                    options={accountTypes}
                    isMultiple={false}
                    // required
                    value={userDetails.typeAccount}
                    onChange={(value) => handleInputChange('typeAccount', value)}
                    error={errors.typeAccount}
                  />
                  <InputElement
                   label="Número de cuenta"
                    // required
                    value={userDetails.accountNumber}
                    onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                    error={errors.accountNumber}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <ButtonElement
                size="s"
                text="Cancelar y volver"
                variant="ghost"
                onClick={() => navigate('/artist/my-profile')}
              />
              <ButtonElement
                size="s"
                text="Guardar y volver"
                onClick={() => handleEditClientProfile()}
                disabled={disableCreateButton}
              />
            </div>
          </div>
        </>
      )}
    </ArtistLayout>
  );
};

export default ArtistEditProfileView;