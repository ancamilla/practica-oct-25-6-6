import AuthLayout from '../../layouts/AuthLayout.jsx';
import RouterElement from '../../components/Elements/RouterElement.jsx';

import TwitterSvgComponent from '../../components/svg/TwitterSvgComponent.jsx';
import GoogleSvgComponent from '../../components/svg/GoogleSvgComponent.jsx';
import { signInWithProvider } from '../../services/AuthServices.js';
import { axiosResponse } from '../../helpers/responses.js';
import { useUser } from '../../context/userContext.jsx';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const RegisterView = () => {
  const NavLinkSelected =
    'flex items-center  text-sm cursor-pointer text-white transition';

  const { updateUser } = useUser();

  const navigate = useNavigate();

  const verifyUserNotExist = async (uid) => {
    const { data } = await axiosResponse({
      url: `/profiles/check-user/${uid}`,
      method: 'get'
    });
    
    if (data) {
      toast.error('Usuario registrado', { position: 'bottom-right' });
      navigate('/login');
      return false;
    }
    return true;
  };

  const handleGoogleSuccess = async () => {
    const { userData, successLogin } = await signInWithProvider('google');
    const verified = await verifyUserNotExist(userData.uid);

    if (verified && successLogin) {
      const userRegisterData = {
        uid: userData.uid,
        name: userData.name,
        provider: 'google'
      };

      const { error, data } = await axiosResponse({
        url: '/profiles/register-by-provider',
        method: 'post',
        body: userRegisterData
      });

      if (error) {
        navigate('/login');
        return;
      }

      const saveUserData = {
        profileId: data.id,
        basicProfileComplete: data.basicProfileComplete,
        onBoardingComplete: false,
        name: data.name,
        roleId: null,
        uid: data.uid
      };

      updateUser(saveUserData);

      navigate('/onboarding');

      if (error) {
        toast.error('Error al crear cuenta', { position: 'bottom-right' });
      }
    }
  };

  return (
    <AuthLayout>
      <section className="relative bg-extraLight ">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
          <a className="flex items-center mb-6 text-2xl font-semibold text-dark ">
            <img className="w-32 mr-2" src={'/assets/images/lateral-color.png'} alt="user photo" />
          </a>

          <div className="w-full dark:border md:mt-0 sm:max-w-md xl:p-0  bg-aquaMarine rounded-md">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8 w-full">
              <h3 className="text-xl text-center font-semibold leading-tight tracking-tight text-black md:text-xl ">
                Regístrate con tus redes sociales
              </h3>
              <div className="flex flex-col gap-2">
                <div>
                  <button
                    className="p-4 w-full rounded-lg shadow-md bg-white flex gap-2 items-center hover:bg-google transition-all hover:text-white"
                    onClick={() => handleGoogleSuccess()}
                  >
                    <GoogleSvgComponent />
                    Continúa con Google
                  </button>
                </div>
                {/* <button
                  className="p-4 w-full rounded-lg shadow-md bg-white flex gap-2 items-center hover:bg-facebook transition-all hover:text-white"
                  // onClick={() => signInWithProvider('facebook')}
                >
                  <FacebookSvgComponent />
                  Continúa con Facebook
                </button> */}
                <button
                  className="p-4 w-full rounded-lg shadow-md bg-white flex gap-2 items-center hover:bg-twitter transition-all hover:text-white"
                  // onClick={() => signInWithProvider('twitter')}
                >
                  <TwitterSvgComponent />
                  Continúa con X
                </button>
              </div>

              <div className="flex gap-2">
                <p className="text-sm font-bold text-black ">¿Ya tienes una cuenta?</p>
                <RouterElement url="/login" classes={NavLinkSelected}>
                  <p className=" text-magenta font-bold text-sm ">Inicia Sesión</p>
                </RouterElement>
              </div>
            </div>
          </div>
          <div
            onClick={() => navigate('/')}
            className="flex border text-magenta border-magenta rounded-lg px-4 py-2 mt-8 gap-2 cursor-pointer hover:bg-magenta transition-all hover:text-white"
          >
            <p>VOLVER</p>
          </div>
        </div>
      </section>
    </AuthLayout>
  );
};

export default RegisterView;
