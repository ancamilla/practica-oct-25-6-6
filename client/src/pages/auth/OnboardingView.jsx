import { useState } from 'react';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import ClientSvgComponent from '../../components/svg/ClientSvgComponent.jsx';
import ArtistSvgComponent from '../../components/svg/ArtistSvgComponent.jsx';
import AdvertisingSvgComponent from '../../components/svg/AdvertisingSvgComponent.jsx';
import ContactSvgComponent from '../../components/svg/ContactSvgComponent.jsx';
import MailingSvgComponent from '../../components/svg/MailingSvgComponent.jsx';
import SocialMediaSvgComponent from '../../components/svg/SocialMediaSvgComponent.jsx';
import AuthLayout from '../../layouts/AuthLayout.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import { useUser } from '../../context/userContext.jsx';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import ClientFinishSvgComponent from '../../components/svg/ClientFinishSvgComponent.jsx';
import ArtistFinishSvgComponent from '../../components/svg/ArtistFinishSvgComponent.jsx';

const OnboardingView = () => {
  const [currentStep, setCurrentStep] = useState(1); // Controla el paso actual
  const [profileType, setProfileType] = useState(null); // Respuesta de la pregunta 1
  const [referredSource, setReferredSource] = useState(null); // Respuesta de la pregunta 1

  const { user, updateUser } = useUser();

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, []);

  const totalSteps = 3;
  // const [answers, setAnswers] = useState({
  // 	question1: null,
  // 	question2: null,
  // 	question3: null
  // }); // Almacena las respuestas

  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };
  const handleFinishOnboard = async () => {
    const body = {
      name: user.name,
      lastName: null,
      email: user.email,
      basicProfileComplete: false,
      profileStatusId: 1,
      profileImage: null,
      onBoardingComplete: true,
      referralSource: referredSource
    };

    const { error, data } = await axiosResponse({
      url: `/profiles/update/${user.profileId}`,
      body,
      method: 'put'
    });
    const userData = data;

    if (!error) {
      let accountType = null;
      if (profileType === 'Cliente') {
        accountType = 2;
      }
      if (profileType === 'Artista') {
        accountType = 3;
      }
      const { error, data } = await axiosResponse({
        url: `/profiles/create-type/${accountType}`,
        body: { profileId: user.profileId },
        method: 'post'
      });

      if (!error) {
        const saveUserData = {
          id: data.id,
          uid: userData.uid,
          profileId: data.profileId,
          basicProfileComplete: false,
          onBoardingComplete: true,
          acceptInitialModal: false,
          profileImage: null,
          roleId: data.roleId,
          name: data.name,
          lastName: data.lastName,
          email: data.email
        };
        if (data?.token) {
          localStorage.setItem('token', data.token);
        }

        updateUser(saveUserData);
        accountType === 2 ? navigate('/dashboard') : navigate('/artist/dashboard');

        toast.success(`Perfil ${profileType} creado`, { position: 'bottom-right' });
      }
    }
  };

  return (
    <AuthLayout>
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        {currentStep === 1 && (
          <div>
            <h3 className="mb-6 text-center font-semibold text-4xl uppercase">
              ¿Que buscas en Creatimatch?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-4">
              {/* Cliente */}
              <div
                className={`${
                  profileType === 'Cliente'
                    ? 'bg-primaryLight text-primary'
                    : 'bg-white lg:text-medium text-dark hover:text-dark'
                }  flex flex-col  justify-center items-center p-2 lg:p-4 gap-2  lg:gap-4 shadow-lg rounded-md cursor-pointer transition-all`}
                onClick={() => setProfileType('Cliente')}
              >
                <h2 className="text-2xl">Cliente</h2>
                <ClientSvgComponent className="h-40 w-40 lg:h-60 lg:w-60" />
                <span className="text-center">Buscar y contratar servicios artísticos.</span>
              </div>
              {/* Artista */}
              <div
                className={`${
                  profileType === 'Artista'
                    ? 'bg-primaryLight text-primary'
                    : 'bg-white lg:text-medium text-dark hover:text-dark'
                }  flex flex-col  justify-center items-center p-2 lg:p-4 gap-2 lg:gap-4 shadow-lg rounded-md cursor-pointer transition-all`}
                onClick={() => setProfileType('Artista')}
              >
                <h2 className="text-2xl">Artista</h2>

                <ArtistSvgComponent className="h-40 w-40 lg:h-60 lg:w-60" />
                <span className="text-center">Soy artista y busco ofrecer mis servicios.</span>
              </div>
            </div>
            <div className="flex justify-between mt-4 w-full items-center">
              <ButtonElement text="Siguiente" variant="magenta" size="m" transparent={true} />
              <div className="flex justify-between gap-2">
                {Array.from({ length: totalSteps }).map((_, index) => (
                  <div
                    key={index}
                    className={`h-3 w-3 rounded-full ${
                      currentStep === index + 1
                        ? 'bg-primary' // Paso actual resaltado
                        : 'bg-primary opacity-20'
                    }`}
                  ></div>
                ))}
              </div>
              <ButtonElement
                text="Siguiente"
                variant="magenta"
                size="m"
                onClick={handleNext}
                disabled={!profileType} // Solo habilitar si hay un perfil seleccionado
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h3 className="mb-6 text-center font-semibold text-4xl uppercase">
              ¿Cómo llegaste a CreatiMatch?
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-2 lg:gap-4">
              {/* Cliente */}
              <div
                className={`${
                  referredSource === 'Redes Sociales'
                    ? 'bg-primaryLight text-primary'
                    : 'bg-white lg:text-medium text-dark hover:text-dark'
                }  flex flex-col  justify-center items-center p-2 lg:p-4 gap-2  lg:gap-4 shadow-lg rounded-md cursor-pointer transition-all`}
                onClick={() => setReferredSource('Redes Sociales')}
              >
                <SocialMediaSvgComponent className="h-32 w-32 md:h-34 md:w-34 lg:w-40 lg:h-40" />

                <span className="text-center">Redes Sociales</span>
              </div>
              <div
                className={`${
                  referredSource === 'Publicidad en la web'
                    ? 'bg-primaryLight text-primary'
                    : 'bg-white lg:text-medium text-dark hover:text-dark'
                }  flex flex-col  justify-center items-center p-2 lg:p-4 gap-2  lg:gap-4 shadow-lg rounded-md cursor-pointer transition-all`}
                onClick={() => setReferredSource('Publicidad en la web')}
              >
                <AdvertisingSvgComponent className="h-32 w-32 md:h-34 md:w-34 lg:w-40 lg:h-40" />

                <span className="text-center">Publicidad en la web</span>
              </div>
              {/* Artista */}
              <div
                className={`${
                  referredSource === 'Mailing'
                    ? 'bg-primaryLight text-primary'
                    : 'bg-white lg:text-medium text-dark hover:text-dark'
                }  flex flex-col  justify-center items-center p-2 lg:p-4 gap-2  lg:gap-4 shadow-lg rounded-md cursor-pointer transition-all`}
                onClick={() => setReferredSource('Mailing')}
              >
                <MailingSvgComponent className="h-32 w-32 md:h-34 md:w-34 lg:w-40 lg:h-40" />

                <span className="text-center">Mailing</span>
              </div>

              <div
                className={`${
                  referredSource === 'Por otros usuarios'
                    ? 'bg-primaryLight text-primary'
                    : 'bg-white lg:text-medium text-dark hover:text-dark'
                }  flex flex-col  justify-center items-center p-2 lg:p-4 gap-2  lg:gap-4 shadow-lg rounded-md cursor-pointer transition-all`}
                onClick={() => setReferredSource('Por otros usuarios')}
              >
                <ContactSvgComponent className="h-32 w-32 md:h-34 md:w-34" />

                <span className="text-center">Por otros usuarios</span>
              </div>
            </div>
            <div className="flex justify-between mt-4 w-full items-center">
              <ButtonElement
                text="Anterior"
                variant="magenta"
                size="m"
                onClick={handleBack}
                disabled={!profileType} // Solo habilitar si hay un perfil seleccionado
              />
              <div className="flex justify-between gap-2">
                {Array.from({ length: totalSteps }).map((_, index) => (
                  <div
                    key={index}
                    className={`h-3 w-3 rounded-full ${
                      currentStep === index + 1
                        ? 'bg-primary' // Paso actual resaltado
                        : 'bg-primary opacity-20'
                    }`}
                  ></div>
                ))}
              </div>
              <ButtonElement
                text="Siguiente"
                variant="magenta"
                size="m"
                onClick={handleNext}
                disabled={!referredSource} // Solo habilitar si hay un perfil seleccionado
              />
            </div>
          </div>
        )}
        {currentStep === 3 && (
          <div className="flex  flex-col justify-center items-center lg:p-8 gap-2 lg:gap-4 rounded-md cursor-pointer transition-all  w-full">
            {profileType === 'Artista' ? (
              <div>
                <ArtistFinishSvgComponent className="h-32 w-32 md:h-80 md:w-80" />
              </div>
            ) : (
              <div>
                <ClientFinishSvgComponent className="h-32 w-32 md:h-80 md:w-80" />
              </div>
            )}
            <h3 className="mb-6 text-center font-semibold text-4xl uppercase">
              LISTO!, Ya puedes comenzar a utilizar Creatimatch.
            </h3>

            {profileType === 'Artista' ? (
              <div className="w-[80%]">
                <h3 className="mb-6 tracking-wider text-center font-semibold text-2xl  italic text-dark">
                  Puedes buscar requerimientos de trabajos artísticos que se adapten a tu perfil y
                  experiencia. Recuerda que para poder postular a los trabajos, primero deberás
                  completar tu información de perfil.
                </h3>
              </div>
            ) : (
              <div className="w-[80%]">
                <h3 className="mb-6 text-dark tracking-wider text-center font-semibold text-xl italic">
                  Te pediremos solo algunos datos adicionales para completar tu perfil, y ya podrás
                  crear y publicar tus requerimientos de servicios artísticos.
                </h3>
              </div>
            )}

            <ButtonElement
              text="Comenzar"
              variant="success"
              size="xxl"
              onClick={handleFinishOnboard}
              disabled={!profileType}
            />
          </div>
        )}
      </div>
    </AuthLayout>
  );
};

export default OnboardingView;
