/* eslint-disable react/prop-types */
import { useLocation, useNavigate } from 'react-router-dom';
import ClientNavbarComponent from '../components/Navbar/ClientNavbarComponent.jsx';
import { useUser } from '../context/userContext.jsx';
// import ClientSidebarComponent from '../components/Sidebar/ClientSidebarComponent.jsx';

const ClientLayout = ({ children }) => {
  const location = useLocation();
	const { user } = useUser();
	  const navigate = useNavigate();


  return (
    <div className="min-h-screen bg-extraLight">
      <ClientNavbarComponent />
      {/* <ClientSidebarComponent /> */}

      <div className="px-1 lg:px-10 p-4 ">
        <div className="px-1 lg:px-4 p-4  mt-14">
          {/* condicionar */}
          {!user.basicProfileComplete && location.pathname != '/edit-profile' && (
            <div className="w-full flex justify-between text-center py-3 border-4 border-dashed border-warningDark bg-warningLight mb-4">
              <span></span>
              <span className=" text-black pl-4">
                Completa tu perfil para tener acceso a todas las funcionalidades de Creatimatch
              </span>
              <span
                onClick={() => navigate('/edit-profile')}
                className="pr-4 cursor-pointer hover:underline"
              >
                Ir a completar perfil
              </span>
            </div>
          )}

          {/* hijo */}
          {children}
        </div>
      </div>
    </div>
  );
};

export default ClientLayout;
