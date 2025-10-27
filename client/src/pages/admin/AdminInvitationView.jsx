import AuthLayout from '../../layouts/AuthLayout.jsx';

import { signInInvitationAdmin } from '../../services/AuthServices.js';
import GoogleSvgComponent from '../../components/svg/GoogleSvgComponent.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import { useNavigate, useParams } from 'react-router-dom';
import { useUser } from '../../context/userContext.jsx';
import { toast } from 'react-toastify';

const AdminInvitationView = () => {
  const { updateUser } = useUser();

  const { email } = useParams();
  const navigate = useNavigate();

  const handleSuccess = async () => {
    const { userData, successLogin, googleEmail } = await signInInvitationAdmin('google');

    if (email != googleEmail) {
      toast.error('Correo incorrecto', { position: 'bottom-right' });
      return;
    }

    const { error, data } = await axiosResponse({
      url: `/profiles/check-admin-user/${email}`,
      method: 'get'
    });
    if (successLogin) {
      if (!error) {
        const checkUser = data;
        if (checkUser) {
          if (checkUser.profileStatusId === 1 || checkUser.profileStatusId === 3) {
            const hasRoleId1 = checkUser.roles.some((role) => role.id === 1);
            const hasRoleId2 = checkUser.roles.some((role) => role.id === 2);
            const hasRoleId3 = checkUser.roles.some((role) => role.id === 3);
            const body = {
              uid: userData.uid,
              email
            };
            const { error, data, msg } = await axiosResponse({
              url: `/profiles/login-admin-invitation`,
              method: 'post',
              body
            });

            if (!error) {
              const userData2 = {
                id: data.id,
                uid: checkUser.uid,
                profileId: data.profileId,
                basicProfileComplete: checkUser.basicProfileComplete,
                onBoardingComplete: checkUser.onBoardingComplete,
                profileImage: checkUser.profileImage,
                name: checkUser.name,
                lastName: checkUser.lastName,
                email: userData.email,
                roleId: hasRoleId1 ? 1 : hasRoleId2 ? 2 : hasRoleId3 ? 3 : null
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
            } else {
              toast.error(msg, { position: 'bottom-right' });
              return;
            }
          }
        } else {
          // TODO: agregar toast para indicar que el correo noe sta registrado
          navigate('/register');
        }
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

          <div className="w-full dark:border md:mt-0 sm:max-w-md xl:p-0  bg-dark rounded-md">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8 w-full">
              <h3 className="text-xl text-center font-semibold leading-tight tracking-tight text-white md:text-xl ">
                Ingresa con tu correo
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

export default AdminInvitationView;
