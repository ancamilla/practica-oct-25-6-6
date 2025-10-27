import AuthLayout from '../../layouts/AuthLayout.jsx';
import RouterElement from '../../components/Elements/RouterElement.jsx';

import { signInWithProvider } from '../../services/AuthServices.js';
import GoogleSvgComponent from '../../components/svg/GoogleSvgComponent.jsx';
import TwitterSvgComponent from '../../components/svg/TwitterSvgComponent.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/userContext.jsx';
import { toast } from 'react-toastify';

const LoginView = () => {
  const NavLinkSelected =
    'flex items-center underline text-sm cursor-pointer text-white transition';
  const { updateUser } = useUser();

  const navigate = useNavigate();

  const handleSuccess = async () => {
    const { userData, successLogin } = await signInWithProvider('google');

    const { error, data } = await axiosResponse({
      url: `/profiles/check-user/${userData.uid}`,
      method: 'get'
    });

    if (data && !data.onBoardingComplete) {
      const saveUserData = {
        profileId: data.id,
        basicProfileComplete: false,
        onBoardingComplete: false,
        name: data.name,
        roleId: null,
        uid: data.uid
      };
      updateUser(saveUserData);
      navigate('/onboarding');
    }
    if (successLogin) {
      if (!error) {
        const checkUser = data;
        if (checkUser) {
          if (checkUser.profileStatusId === 1 || checkUser.profileStatusId === 3) {
            const hasRoleId1 = checkUser.roles.some((role) => role.id === 1);
            const hasRoleId2 = checkUser.roles.some((role) => role.id === 2);
            const hasRoleId3 = checkUser.roles.some((role) => role.id === 3);
            const body = {
              uid: userData.uid
            };
            const { error, data } = await axiosResponse({
              url: `/profiles/login-rs`,
              method: 'post',
              body
            });

            if (!error) {
              const userData2 = {
                id: data.id,
                uid: data.uid,
                profileId: data.profileId,
                basicProfileComplete: checkUser.basicProfileComplete,
                onBoardingComplete: checkUser.onBoardingComplete,
                profileImage: checkUser?.profileImage
                  ? checkUser?.profileImage.length > 0
                    ? checkUser?.profileImage[0].data
                    : null
                  : null,
                name: checkUser.name,
                lastName: checkUser.lastName,
                email: userData.email,
                acceptInitialModal: true,
                roleId: hasRoleId1 ? 1 : hasRoleId2 ? 2 : hasRoleId3 ? 3 : null,
                token: data.tokens
              };

              if (data?.token) {
                localStorage.setItem('token', data.token);
              }

              updateUser(userData2);
              hasRoleId1
                ? navigate('/admin/dashboard')
                : hasRoleId2
                ? navigate('/dashboard')
                : navigate('/artist/dashboard');
            }
          }
        } else {
          toast.error('Cuenta no registrada', { position: 'bottom-right' });
          navigate('/register');
        }
      }
    }
  };

  return (
    <AuthLayout>
      <section className="relative bg-extraLight ">
        {/* <div className="absolute top-[25%] left-[-25%]">
          <div onClick={() => navigate('/')} className="flex gap-2 cursor-pointer">
            <ArrowBackSvgComponent />
            <p>VOLVER</p>
          </div>
        </div> */}
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
          <a className="flex items-center mb-6 text-2xl font-semibold text-dark ">
            <img className="w-32 mr-2" src={'/assets/images/lateral-color.png'} alt="user photo" />
          </a>

          <div className="w-full dark:border md:mt-0 sm:max-w-md xl:p-0  bg-magenta rounded-md">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8 w-full">
              <h3 className="text-xl text-center font-semibold leading-tight tracking-tight text-white md:text-xl ">
                Ingresa con tus redes sociales
              </h3>
              <div className="flex flex-col gap-2">
                <div>
                  <button
                    className="p-4 w-full rounded-lg shadow-md bg-white flex gap-2 items-center hover:bg-google transition-all hover:text-white"
                    onClick={() => handleSuccess()}
                  >
                    <GoogleSvgComponent />
                    Ingresa con Google
                  </button>
                </div>
                {/* <button
                  className="p-4 w-full rounded-lg shadow-md bg-white flex gap-2 items-center hover:bg-facebook transition-all hover:text-white"
                  onClick={() => signInWithProvider('facebook')}
                >
                  <FacebookSvgComponent />
                  Ingresa con Facebook
                </button> */}
                <button
                  className="p-4 w-full rounded-lg shadow-md bg-white flex gap-2 items-center hover:bg-twitter transition-all hover:text-white"
                  onClick={() => signInWithProvider('twitter')}
                >
                  <TwitterSvgComponent />
                  Ingresa con X
                </button>
              </div>

              <div className="flex gap-2">
                <p className="text-sm font-light text-light dark:text-light">
                  ¿Todavía no tienes cuenta?
                </p>
                <RouterElement url="/register" classes={NavLinkSelected}>
                  <p className="tracking-wider text-sm ">Regístrate</p>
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

export default LoginView;
