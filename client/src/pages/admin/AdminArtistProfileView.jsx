/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import { useParams } from 'react-router-dom';
import { axiosResponse } from '../../helpers/responses.js';
import ServiceSectionDivider from '../../components/Client/NewRequeriment/ServiceSectionDivider.jsx';
import LabelElement from '../../components/Elements/LabelElement.jsx';
import CarouselComponent from '../../components/CarouselComponent.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';

const AdminArtistProfileView = () => {
  const breadcrumbs = [
    { label: 'Dashboard', href: '/admin/dashboard' },
    { label: 'Gestión Artistas', href: '/admin/users/artists' },
    { label: 'Perfil Artista' }
  ];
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
    files: [],
    specialities: '',
    webUrl: '',
    nationality: '',
    previousWork: ''
  });

  const { uid } = useParams();

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    try {
      const { error, data } = await axiosResponse({ url: `/artist/get-artist/${uid}` });

      if (!error) {
        if (data.profileImage == null) {
          data.profileImage = [];
        }
        let regionCoverageParsed = null;

        if (data.regionCoverages) {
          // ['Arica y Parinacota', 'Antofagasta'] asi es el original
          regionCoverageParsed = data.regionCoverages.replace(/[[\]']/g, '').replace(/,/g, ', ');
        }

        let styleParsed = [];
        if (data.styles) {
          styleParsed = data.styles.replace(/[[\]']/g, '').replace(/,/g, ', ');
        }

        let specialitiesParsed = [];
        if (data.specialities) {
          specialitiesParsed = data.specialities.replace(/[[\]']/g, '').replace(/,/g, ', ');
        }

        setUserDetails({
          profileId: data.profileId,
          name: data.name,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          profileImage: data.profileImage || [],
          bank: data.bank ? [data.bank] : null,
          typeAccount: data.typeAccount ? [data.typeAccount] : null,
          accountNumber: data.accountNumber,
          companyActive: data.companyActive || false,
          companyName: data.companyName || '',
          companyRut: data.companyRut || '',
          rut: data.rut || '',
          styles: styleParsed,
          experience: data.experience
            ? `${data.experience} ${data.experience > 1 ? 'años' : 'año'}`
            : null,
          regionCoverages: regionCoverageParsed,
          specialities: specialitiesParsed,
          restrictions: data.restrictions,
          twitterUrl: data.twitterUrl,
          facebookUrl: data.facebookUrl,
          nationality: data.nationality,
          previousWork: data.previousWork,
          instagramUrl: data.instagramUrl,
          webUrl: data.webUrl,
          files: data.files || []
        });
      }
    } catch (error) {
      console.error('Error al obtener detalles de usuario:', error);
    }
  };

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />
      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Perfil Artista
            </h1>
          </div>
        </div>
      </div>
      <div className="w-full transition-all">
        <div className="flex gap-4 flex-col transition-all">
          <div className="w-full flex flex-col gap-4 transition-all">
            <div className=" w-full flex gap-4 ">
              <div className="flex flex-col w-full gap-2 bg-white p-4 shadow-lg rounded-md">
                <ServiceSectionDivider title="Datos Personales" />
                <LabelElement label="Nombre" text={userDetails.name || null} textSize="text-xl" />
                <LabelElement
                  label="Apellido"
                  textSize="text-xl"
                  text={userDetails.lastName || null}
                />
                <LabelElement label="Correo" textSize="text-xl" text={userDetails.email} />
                <LabelElement
                  label="País de origen"
                  textSize="text-xl"
                  text={userDetails.nationality}
                />
                <LabelElement
                  label="Télefono"
                  textSize="text-xl"
                  text={userDetails.phone || null}
                />
                <LabelElement
                  label="Twitter"
                  textSize="text-xl"
                  text={userDetails.twitterUrl || null}
                />
                <LabelElement
                  label="Instagram"
                  textSize="text-xl"
                  text={userDetails.instagramUrl || null}
                />
                <LabelElement
                  label="Facebook"
                  textSize="text-xl"
                  text={userDetails.facebookUrl || null}
                />
                <LabelElement label="Web" textSize="text-xl" text={userDetails.webUrl || null} />
              </div>
              <div className="flex flex-col w-full gap-2 bg-white p-4 shadow-lg rounded-md">
                <ServiceSectionDivider title="Datos de artista" />
                <LabelElement
                  label="Especialidades"
                  text={userDetails.specialities || null}
                  textSize="text-xl"
                />
                <LabelElement
                  label="Estilos"
                  text={userDetails.styles || null}
                  textSize="text-xl"
                />
                <LabelElement
                  label="Cobertura"
                  text={userDetails.regionCoverages || null}
                  textSize="text-xl"
                />
                <LabelElement
                  label="Experiencia"
                  text={userDetails.experience}
                  textSize="text-xl"
                />
                <LabelElement
                  label="Cantidad de proyectos previos"
                  textSize="text-xl"
                  text={userDetails.previousWork}
                />
                <LabelElement
                  label="Restricciones"
                  text={userDetails.restrictions || null}
                  textSize="text-xl"
                />
              </div>
              <div className="col-span-1 bg-white p-4 shadow-lg rounded-md flex flex-col  items-center w-full">
                <ServiceSectionDivider title="Imagen de perfil" />
                <div className="w-full h-full flex justify-center items-center">
                  <img
                    className="w-[10rem] h-[10rem] rounded-full bg-white"
                    src={
                      userDetails?.profileImage.length > 0
                        ? userDetails?.profileImage[0].data
                        : '/assets/images/ProfileImages.svg'
                    }
                    alt="user photo"
                  />
                </div>
              </div>
            </div>

            <div className="w-full grid grid-cols-3 gap-4">
              {/* <div className="col-span-2 w-full bg-white h-2"></div> */}
              <CarouselComponent
                images={userDetails.files}
                gridCol="col-span-2"
                dividerText="Portafolio"
              />

              <div className="flex flex-col w-full gap-2 bg-white p-4 shadow-lg rounded-md">
                <ServiceSectionDivider title="Datos Bancarios" />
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
                <LabelElement label="Rut" text={userDetails.rut || null} textSize="text-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminArtistProfileView;
