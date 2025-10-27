/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import ServiceSectionDivider from '../../components/Client/NewRequeriment/ServiceSectionDivider.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import InputElement from '../../components/Elements/InputElement.jsx';
import MultiSelectElement from '../../components/Elements/MultiSelectElement.jsx';
import FileUploadComponent from '../../components/FileUploadComponent.jsx';
import { useUser } from '../../context/userContext.jsx';
import ClientLayout from '../../layouts/ClientLayout.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import CheckboxElement from '../../components/Elements/CheckboxElement.jsx';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const ClientEditProfileView = () => {
  const breadcrumbs = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Mi Perfil', href: '/my-profile' },
    { label: 'Edición de perfil' }
  ];

  const navigate = useNavigate();

  const [disableCreateButton, setDisableCreateButton] = useState(false);
  const [loading, setLoading] = useState(true);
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
    bankRut: '',
    accountHolder: ''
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
    bankRut: false,
    accountHolder: false
  });

  const { user, updateUser } = useUser();

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    try {
      setLoading(true);
      const { error, data } = await axiosResponse({ url: `/profiles/check-user/${user.uid}` });

      if (!error) {
        if (data.profileImage == null) {
          data.profileImage = [];
        }
        setUserDetails({
          profileId: data.id,
          name: data.name || '',
          lastName: data.lastName || '',
          email: data.email || '',
          phone: data.phone || '',
          profileImage: data.profileImage,
          bank: data.bank ? [data.bank] : [''],
          typeAccount: data.typeAccount ? [data.typeAccount] : [''],
          accountNumber: data.accountNumber,
          companyActive: data.companyActive || false, // Si no viene definido, usar false
          companyName: data.companyName || '',
          companyRut: data.companyRut || '',
          rut: data.rut || '',
          bankRut: data.bankRut || '',
          accountHolder: data.accountHolder || ''
        });
      }
    } catch (error) {
      console.error('Error al obtener detalles de usuario:', error);
    }
    setLoading(false);
  };

  const handleEditClientProfile = async () => {
    setDisableCreateButton(true);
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
        rut: userDetails.rut,
        bankRut: userDetails.bankRut || null,
        accountHolder: userDetails.accountHolder || null
      };
      const { error, msg, data } = await axiosResponse({
        url: `/profiles/update-client/${userDetails.profileId}`,
        method: 'put',
        body
      });

      if (!error) {
        if (data.profileImage && typeof data.profileImage == 'string') {
          data.profileImage = [JSON.parse(data.profileImage)];
        }

        const userData = {
          id: data.id,
          uid: data.uid,
          basicProfileComplete: data.basicProfileComplete,
          profileId: data.profileId,
          profileImage: user.profileImage,
          name: data.name,
          lastName: data.lastName,
          email: data.email,
          acceptInitialModal: true,
          roleId: 2,
          token: user.token
        };
        updateUser(userData);
        navigate('/my-profile');
        toast.success('Usuario editado correctamente', { position: 'bottom-right' });
      } else {
        toast.error(msg, { position: 'bottom-right' });
      }
    } else {
      const formattedFields = missingFields.join(', ');
      const errorMessage = formattedFields
        ? `Campos requeridos faltantes: ${formattedFields}`
        : 'Campos requeridos faltantes';
      toast.error(errorMessage, { position: 'bottom-right' });
    }
    setDisableCreateButton(false);
  };

  const validateForm = () => {
    setErrors({});

    const newErrors = {};
    const missingFields = [];

    const fieldLabels = {
      name: 'Nombre',
      lastName: 'Apellido',
      rut: 'RUT',
      email: 'Correo',
      phone: 'Teléfono'
    };

    if (!userDetails.name || userDetails.name.trim() === '') {
      newErrors.name = true;
      missingFields.push(fieldLabels.name);
    }
    if (!userDetails.lastName || userDetails.lastName.trim() === '') {
      newErrors.lastName = true;
      missingFields.push(fieldLabels.lastName);
    }
    if (!userDetails.rut || userDetails.rut.trim() === '') {
      newErrors.rut = true;
      missingFields.push(fieldLabels.rut);
    }
    if (!userDetails.email || userDetails.email.trim() === '') {
      newErrors.email = true;
      missingFields.push(fieldLabels.email);
    }
    if (!userDetails.phone || userDetails.phone.trim() === '') {
      newErrors.phone = true;
      missingFields.push(fieldLabels.phone);
    }

    setErrors(newErrors);

    return {
      isValid: Object.keys(newErrors).length === 0,
      missingFields
    };
  };

  // Manejador genérico para actualizar los detalles del usuario
  const handleInputChange = (field, value) => {
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [field]: value
    }));
  };

  // Manejador del checkbox
  const handleCheckboxChange = () => {
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      companyActive: !prevDetails.companyActive // Alternar el valor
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

  if (loading) return <p></p>;
  return (
    <ClientLayout>
      <BreadcrumbElement items={breadcrumbs} />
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
            Información básica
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
        {activeTab === 'basic' ? (
          <>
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
                    value={userDetails.lastName}
                    required
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    error={errors.lastName}
                  />
                  <InputElement
                    label="Rut"
                    required
                    value={userDetails.rut}
                    isRut={true}
                    onChange={(e) => handleInputChange('rut', e.target.value)}
                    error={errors.rut}
                  />
                </div>
                {userDetails.companyActive && (
                  <>
                    <InputElement
                      label="Razón Social"
                      value={userDetails.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      errorMessage="Apellido requerido"
                      error={errors.companyName}
                    />
                    <InputElement
                      label="Rut de empresa"
                      value={userDetails.companyRut}
                      onChange={(e) => handleInputChange('companyRut', e.target.value)}
                      errorMessage="Rut de empresa requerido"
                      error={errors.companyName}
                    />
                  </>
                )}
                <CheckboxElement
                  checkedData={userDetails.companyActive}
                  handleCheckboxChange={handleCheckboxChange}
                  label="Soy Empresa"
                />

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
                      required
                      value={userDetails.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      error={errors.email}
                    />
                    <p className="italic text-xs text-dark  opacity-80">
                      Este águila será utilizado para todas las comunicaciones y notificaciones.
                      Asegúrate de que sea válido y esté correctamente escrito.
                    </p>
                  </div>
                  <InputElement
                    label="Teléfono"
                    type="tel"
                    required
                    value={userDetails.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    error={errors.phone}
                  />
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white w-full shadow-lg rounded-md p-4">
            <div className="flex flex-col gap-2">
              <ServiceSectionDivider title="Información bancaria" />
              <p className="italic text-xs text-dark  opacity-80">
                Utilizaremos esta información para eventuales devoluciones de dinero. Asegúrate de
                registrar una cuenta que se encuentre activa.
                (Puedes llenarlos mas tarde si lo deseas)
              </p>
              {/* Mostrar "Razón social" solo si es empresa */}
              <InputElement
                label="Titular de la cuenta"
               // required
                value={userDetails.accountHolder}
                onChange={(e) => handleInputChange('accountHolder', e.target.value)}
                error={errors.accountHolder}
              />
              
              {/* Mostrar "Rut de empresa" solo si es empresa */}
              <InputElement
                label="Rut del titular"
                isRut={true}
                // required
                value={userDetails.bankRut}
                onChange={(e) => handleInputChange('bankRut', e.target.value)}
                error={errors.bankRut}
              />
              <MultiSelectElement
                placeholder="Seleccione un banco"
                options={banks}
                // required
                label="Banco"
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
                type="text"
                // required
                value={userDetails.accountNumber}
                onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                error={errors.accountNumber}
              />
            </div>
          </div>
        )}
        <div className="flex justify-end gap-2 mt-4">
          <ButtonElement
            size="s"
            text="Cancelar y volver"
            variant="ghost"
            onClick={() => navigate('/my-profile')}
          />
          <ButtonElement
            size="s"
            text="Guardar y volver"
            onClick={() => handleEditClientProfile()}
            disabled={disableCreateButton}
          />
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientEditProfileView;
