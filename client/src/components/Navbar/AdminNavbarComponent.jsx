'use client';

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifyUserLogin } from '../../services/AuthServices.js';
import { useUser } from '../../context/userContext.jsx';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp, MdMenu } from 'react-icons/md';
import RouterElement from './../Elements/RouterElement.jsx';
import UserInfoNavbarComponent from './UserInfoNavbarComponent.jsx';

const AdminNavbarComponent = () => {
  const { user } = useUser();
  // const location = useLocation();

  const [isGroupAndPersonsOpen, setIsGroupAndPersonsOpen] = useState(false);
  const [isServicesManagementOpen, setIsServicesManagementOpen] = useState(false);
  const [isAuthState, setIsAuthState] = useState({ isAuth: false, roleId: null });
  const [isOpen, setIsOpen] = useState(false);
  const [isHamMenuOpen, setIsHamMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    setIsAuthState(verifyUserLogin());

    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.clear('user');
    navigate('/login');
  };

  // const selected =
  // 	'flex items-center text-sm cursor-pointer w-full mx-4 my-2 transition-all duration-75 group text-white border-b border-b-secondary hover:border-b hover:border-b-white';
  const selected2 =
    'flex items-center text-sm cursor-pointer w-full px-4 py-2 text-dark transition duration-75 group hover:bg-light ';
  const hamSelected =
    'flex justify-start font-bold items-center text-lg cursor-pointer w-full py-4 px-2 text-primaryDark transition duration-75 group hover:bg-light hover:text-primary';
  const hamSelected2 =
    'flex justify-start font-bold items-center text-lg  w-full py-2 px-2 text-primaryDark transition duration-75 group';
  const subHamSelected =
    'flex justify-start items-center text-lg cursor-pointer w-full px-10 py-1 text-primaryDark transition duration-75 group hover:bg-light hover:text-primary';

  return (
    <nav className="fixed top-0 py-2 z-50 w-full bg-white shadow">
      <div className="pr-2 lg:px-5 lg:pl-3 px-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start rtl:justify-end ">
            <a href="/" className="flex ms-2 md:me-24">
              <img className="w-24" src={'/assets/images/lateral-color.png'} alt="user photo" />
            </a>
          </div>

          {/* Botón de menú hamburguesa (solo visible en pantallas pequeñas) */}
          <div className="lg:hidden">
            <button onClick={() => setIsHamMenuOpen(!isHamMenuOpen)} className="p-2 text-dark">
              <MdMenu size={24} />
            </button>
          </div>

          {isAuthState.isAuth && (
            <UserInfoNavbarComponent
              user={user}
              isAuthState={isAuthState}
              buttonRef={buttonRef}
              menuRef={menuRef}
            />
          )}
        </div>
        {/* Menú desplegable de opciones para dispositivos móviles */}
        <div className={`${isHamMenuOpen ? 'block' : 'hidden'} lg:hidden relative `}>
          <div className="bg-light shadow-lg right-0 top-0 absolute h-screen flex flex-col max-w-screen w-full overflow-auto px-2">
            <div className="py-6 text-primary flex justify-start items-center gap-1">
              <img
                className="w-10 h-10 rounded-full bg-transparent"
                src={'/assets/images/ProfileImages.svg'}
                alt="user photo"
              />
              <div>
                <p className="opacity-60">{isAuthState && user?.name}</p>
                <p className="opacity-60">{isAuthState && user?.email}</p>
              </div>
            </div>

            <div className="h-[1px] w-full bg-primaryLight opacity-30" />
            <RouterElement url="/admin/dashboard" classes={hamSelected}>
              <p>Dashboard</p>
            </RouterElement>
            {}

            <div className="h-[1px] w-full bg-primaryLight opacity-30" />
            <div className="flex justify-end flex-col w-full">
              <button
                type="button"
                onClick={() => {
                  setIsGroupAndPersonsOpen(!isGroupAndPersonsOpen);
                }}
                className="flex items-center w-full text-base text-dark transition duration-75 rounded-lg group hover:bg-light dark:hover:bg-medium"
              >
                <span className={hamSelected2}>Grupos y Personas</span>
                {!isGroupAndPersonsOpen ? (
                  <MdOutlineKeyboardArrowDown />
                ) : (
                  <MdOutlineKeyboardArrowUp />
                )}
              </button>

              {isGroupAndPersonsOpen && (
                <ul>
                  <RouterElement url="/admin/users/admins" classes={subHamSelected}>
                    <p>Administradores</p>
                  </RouterElement>
                  <RouterElement url="/admin/users/clients" classes={subHamSelected}>
                    <p>Clientes</p>
                  </RouterElement>
                  <RouterElement url="/admin/users/artists" classes={subHamSelected}>
                    <p>Artistas</p>
                  </RouterElement>
                </ul>
              )}
            </div>
            <div className="h-[1px] w-full bg-primaryLight opacity-30" />

            <div className="flex justify-end flex-col w-full">
              <button
                type="button"
                onClick={() => {
                  setIsServicesManagementOpen(!isServicesManagementOpen);
                }}
                className="flex items-center w-full text-base text-dark transition duration-75 rounded-lg group hover:bg-light dark:hover:bg-medium"
              >
                <span className={hamSelected2}>Gestión de Servicios</span>
                {!isServicesManagementOpen ? (
                  <MdOutlineKeyboardArrowDown />
                ) : (
                  <MdOutlineKeyboardArrowUp />
                )}
              </button>
              {isServicesManagementOpen && (
                <ul>
                  <RouterElement
                    url="/admin/art-and-services/characteristics"
                    classes={subHamSelected}
                  >
                    <p>Características</p>
                  </RouterElement>
                  <RouterElement url="/admin/art-and-services/services" classes={subHamSelected}>
                    <p>Servicios</p>
                  </RouterElement>
                </ul>
              )}
            </div>
            <div className="h-[1px] w-full bg-primaryLight opacity-30" />
            <RouterElement url="/admin/commissions" classes={hamSelected}>
              <p>Comisiones</p>
            </RouterElement>
            <div className="h-[1px] w-full bg-primaryLight opacity-30" />
            <RouterElement url="admin/matches" classes={hamSelected}>
              <p>Requerimientos</p>
            </RouterElement>
            <div className="h-[1px] w-full bg-primaryLight opacity-30" />
            <RouterElement url="/admin/statistics" classes={hamSelected}>
              <p>Estadísticas generales</p>
            </RouterElement>
            <div className="h-[1px] w-full bg-primaryLight opacity-30" />
            <div onClick={handleLogout} className={hamSelected}>
              <p>Cerrar Sesión</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbarComponent;
