/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import ClientLayout from '../../layouts/ClientLayout.jsx';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/userContext.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import ServiceSectionDivider from '../../components/Client/NewRequeriment/ServiceSectionDivider.jsx';
import LabelElement from '../../components/Elements/LabelElement.jsx';

const ClientProfileView = () => {
  const breadcrumbs = [{ label: 'Dashboard', href: '/dashboard' }, { label: 'Mi perfil' }];
  const [userDetails, setUserDetails] = useState({
    name: null,
    lastName: null,
    email: null,
    phone: null,
    profileImage: null,
    bank: null,
    accountNumber: null,
    bankRut: null,
    companyActive: null,
    typeAccount: null,
    companyName: null,
    companyRut: null,
    rut: null,
    accountHolder: null
  });

  const navigate = useNavigate();
  const { user } = useUser();

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    try {
      const { data, error } = await axiosResponse({ url: `/profiles/check-user/${user.uid}` });

      if (!error) {
        setUserDetails({
          name: data.name,
          lastName: data.lastName,
          email: data.email,
          phone: `+56${data.phone}`,
          profileImage: data.profileImage && data?.profileImage != '' ? data?.profileImage : '',
          bank: data.bank,
          bankRut: data.bankRut,
          accountNumber: data.accountNumber,
          companyActive: data.companyActive,
          companyName: data.companyName,
          companyRut: data.companyRut,
          typeAccount: data.typeAccount,
          rut: data.rut,
          accountHolder: data.accountHolder
        });
      }
    } catch (error) {
      console.error('Error al obtener detalles de usuario:', error);
    }
  };

  return (
    <ClientLayout>
      <BreadcrumbElement items={breadcrumbs} />
      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Mi Perfil
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Completa tu información de perfil para acceder a todas las funcionalidades de
              Creatimatch.
            </p>
          </div>
          <ButtonElement
            size="m"
            text="Editar perfil"
            variant="green"
            onClick={() => {
              navigate('/edit-profile');
            }}
          />
        </div>
      </div>

      <div className="w-full transition-all">
        <div className="flex gap-4 flex-col transition-all">
          <div className="w-full grid grid-cols-4 gap-4 transition-all">
            <div className="col-span-3 w-full flex gap-4 ">
              {/* Datos personales */}
              <div className="flex flex-col w-full gap-2 bg-white p-4 shadow-lg rounded-md">
                <ServiceSectionDivider title="Datos Personales" />
                <LabelElement label="Nombre" text={userDetails.name || null} textSize="text-xl" />
                <LabelElement
                  label="Apellido"
                  textSize="text-xl"
                  text={userDetails.lastName || null}
                />
                {userDetails?.companyActive && (
                  <LabelElement
                    label="RazonSocial"
                    text={userDetails?.companyName || null}
                    textSize="text-xl"
                  />
                )}
                <LabelElement label="Rut" text={userDetails.rut || null} textSize="text-xl" />

                <LabelElement label="Correo" textSize="text-xl" text={userDetails.email || null} />
                <LabelElement
                  label="Teléfono"
                  textSize="text-xl"
                  text={userDetails.phone || null}
                />
              </div>
              {/* Datos bancarios */}

              <div className="flex flex-col w-full gap-2 bg-white p-4 shadow-lg rounded-md">
                <ServiceSectionDivider title="Datos Bancarios" />
                <LabelElement
                  label="Titular de la cuenta"
                  text={userDetails.accountHolder || null}
                  textSize="text-xl"
                />
                <LabelElement
                  label="Rut del titular"
                  text={userDetails.bankRut || null}
                  textSize="text-xl"
                />

                <LabelElement label="Banco" text={userDetails.bank || null} textSize="text-xl" />
                <LabelElement
                  label="Número de cuenta"
                  text={userDetails.accountNumber || null}
                  textSize="text-xl"
                />
                <LabelElement
                  label="Tipo de cuenta"
                  text={userDetails.typeAccount || null}
                  textSize="text-xl"
                />
              </div>
            </div>
            {/* Datos personales */}
            <div className="col-span-1 bg-white p-4 shadow-lg rounded-md flex flex-col  items-center">
              <ServiceSectionDivider title="Imagen de perfil" />
              <div className="w-full h-full flex justify-center items-center">
                <img
                  className="w-[10rem] h-[10rem] rounded-full bg-white"
                  src={
                    userDetails?.profileImage
                      ? userDetails.profileImage[0].data
                      : '/assets/images/ProfileImages.svg'
                  }
                  alt="user photo"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientProfileView;
