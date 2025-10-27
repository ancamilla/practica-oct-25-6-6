/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import ClientLayout from '../../layouts/ClientLayout.jsx';
import { useNavigate, useParams } from 'react-router-dom';
import { axiosResponse } from '../../helpers/responses.js';
import ServiceSectionDivider from '../../components/Client/NewRequeriment/ServiceSectionDivider.jsx';
import LabelElement from '../../components/Elements/LabelElement.jsx';
import CarouselComponent from '../../components/CarouselComponent.jsx';
import ModalElement from '../../components/Elements/ModalElement.jsx';
import { useUser } from '../../context/userContext.jsx';

const ClientApplicantView = () => {
  const { id } = useParams();
  const breadcrumbs = [{ label: 'Dashboard', href: '/dashboard' }, { label: 'Mi perfil' }];
  const [wasAwarded, setWasAwarded] = useState(true);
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
    specialities: [],
    regionCoverages: [],
    restriction: '',
    twitterUrl: '',
    instagramUrl: '',
    facebookUrl: '',
    files: []
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const { user } = useUser();

  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    fetchUserDetails();
    fetchMatchStatus();
  }, []);
  const fetchMatchStatus = async () => {
    try {
      const { error, data } = await axiosResponse({
        url: `/requirements/was-awarded/${params.requirementId}`
      });

      if (!error) {
        setWasAwarded(data);
      }
    } catch (error) {
      console.error('Error al obtener detalles de usuario:', error);
    }
  };

  const fetchUserDetails = async () => {
    try {
      const { error, data } = await axiosResponse({
        url: `/artist/get-artist-by-id/${id}`
      });

      if (!error) {
        if (data.profileImage == null) {
          data.profileImage = [];
        }
        let regionCoverageParsed = null;
        let specialitiesParsed = null;

        if (data.regionCoverages) {
          regionCoverageParsed = data.regionCoverages.replace(/[[\]']/g, '');
        }
        if (data.specialities) {
          specialitiesParsed = data.specialities.replace(/[[\]']/g, '');
        }

        let styleParsed = [];
        if (data.styles) {
          styleParsed = data.styles.replace(/[[\]']/g, '');
        }

        setUserDetails({
          profileId: data.profileId,
          name: data.name,
          lastName: data.lastName,
          // email: data.email,
          // phone: data.phone,
          profileImage: data.profileImage || [],
          typeAccount: data.typeAccount ? [data.typeAccount] : null,
          companyName: data.companyName || '',
          companyRut: data.companyRut || '',
          rut: data.rut || '',
          styles: styleParsed,
          specialities: specialitiesParsed,
          experience: data.experience
            ? `${data.experience} ${data.experience > 1 ? 'años' : 'año'}`
            : null,
          regionCoverages: regionCoverageParsed,
          restriction: data.restriction,
          // twitterUrl: data.twitterUrl,
          // facebookUrl: data.facebookUrl,
          // instagramUrl: data.instagramUrl,
          files: data.files || []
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
              Perfil del Artista
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Completa el siguiente formulario para crear un nuevo requerimiento.
            </p>
          </div>
          {!wasAwarded && (
            <ButtonElement
              size="m"
              text="Seleccionar postulante"
              variant="magenta"
              onClick={() => setIsModalOpen(true)}
            />
          )}
        </div>
      </div>
      <div className="w-full transition-all">
        <div className="flex gap-4 flex-col transition-all">
          <div className="w-full flex flex-col gap-4 transition-all">
            <div className=" w-full flex gap-4 ">
              <div className="flex flex-col w-full gap-6 bg-white p-4 shadow-lg rounded-md">
                <ServiceSectionDivider title="Datos Personales" />
                <LabelElement label="Nombre" text={userDetails.name || null} textSize="text-2xl" />
                <LabelElement
                  label="Apellido"
                  textSize="text-2xl"
                  text={userDetails.lastName || null}
                />
                {/* <LabelElement label="Correo" textSize="text-2xl" text={userDetails.email || null} />
                <LabelElement
                  label="Télefono"
                  textSize="text-2xl"
                  text={userDetails.phone || null}
                />
                <LabelElement
                  label="Twitter"
                  textSize="text-2xl"
                  text={userDetails.twitterUrl || null}
                />
                <LabelElement
                  label="Instagram"
                  textSize="text-2xl"
                  text={userDetails.instagramUrl || null}
                /> */}
              </div>
              <div className="flex flex-col w-full gap-6 bg-white p-4 shadow-lg rounded-md">
                <ServiceSectionDivider title="Datos de artista" />
                <LabelElement
                  label="Especialidades"
                  text={userDetails.specialities || null}
                  textSize="text-2xl"
                />
                <LabelElement
                  label="Estilos"
                  text={userDetails.styles || null}
                  textSize="text-2xl"
                />
                <LabelElement
                  label="Cobertura"
                  text={userDetails.regionCoverages || null}
                  textSize="text-2xl"
                />
                <LabelElement
                  label="Experiencia"
                  text={userDetails.experience}
                  textSize="text-2xl"
                />
                <LabelElement
                  label="Restricciones"
                  text={userDetails.restriction || null}
                  textSize="text-2xl"
                />
              </div>

              <CarouselComponent
                images={userDetails.files}
                gridCol="col-span-2"
                dividerText="Portafolio"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Confirmación de selección de postulante. Estás seleccionando al artista [nombre artista] para
      llevar a cabo tu requerimiento [nombre requerimiento]. Al confirmar, te redirigiremos al
      proceso de pago para concretar el Match. ¿Deseas continuar? [cancelar] / [Sí, continuar al
      pago] */}
      <ModalElement
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        cancelBtnMessage="cancelar"
        continueBtnMessage="Sí, continuar al pago"
        continueFunction={() => navigate(`/resume/${params.requirementId}/${params.id}`)}
        cancelButton
        continueButton
        title="Confirmación de selección de postulante."
        subtitle={``}
      >
        <p className="mt-4">
          {`Estás seleccionando al artista ${userDetails.name} para llevar a cabo tu requerimiento .`}
        </p>
        <p className="mt-4">
          Al confirmar, te redirigiremos al proceso de pago para concretar el Match.
        </p>
      </ModalElement>
    </ClientLayout>
  );
};

export default ClientApplicantView;
