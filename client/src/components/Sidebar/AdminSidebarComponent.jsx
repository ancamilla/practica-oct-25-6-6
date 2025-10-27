import { useEffect, useState } from 'react';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';
import RouterElement from '../Elements/RouterElement.jsx';
import { useLocation } from 'react-router-dom';

const AdminSidebarComponent = () => {
  // Estados para controlar la visibilidad de las secciones colapsables
  const [isUserManagementOpen, setIsUserManagementOpen] = useState(false);
  const [isUserTransactionOpen, setIsUserTransacionOpen] = useState(false);
  const [isServicesManagementOpen, setIsServicesManagementOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    // Abre "Grupos y Personas" si la ruta coincide con alguna de las relacionadas
    if (
      location.pathname === '/admin/users/admins' ||
      location.pathname === '/admin/users/clients' ||
      location.pathname === '/admin/users/artists' ||
      location.pathname === '/admin/users'
    ) {
      setIsUserManagementOpen(true);
    }

    if (
      location.pathname === '/admin/art-and-services/services' ||
      location.pathname === '/admin/art-and-services/characteristics'
    ) {
      setIsServicesManagementOpen(true);
    }
    if (
      location.pathname === '/admin/transaction/statistics' ||
      location.pathname === '/admin/transaction/records'
    ) {
      setIsUserTransacionOpen(true);
    }
  }, [location.pathname]);

  // Clases CSS para los elementos seleccionados y no seleccionados
  const selected =
    'flex items-center w-full cursor-pointer p-2 bg-aquaMarine text-white transition duration-75 rounded-lg group ';
  const noSelected =
    'flex items-center w-full cursor-pointer p-2 text-white transition duration-75 rounded-lg group hover:bg-white hover:text-magenta';

  const selectedSub =
    'flex items-center my-2 cursor-pointer p-2 bg-aquaMarine text-white transition duration-75 rounded-lg ml-8 group ';

  const noSelectedSub =
    'flex items-center my-2 cursor-pointer p-2 text-white transition duration-75 rounded-lg group ml-8 hover:bg-white hover:text-magenta ';

  return (
    <aside
      id="logo-sidebar"
      className="fixed top-0 left-0 z-40 w-72 h-screen pt-20 transition-transform -translate-x-{full}  sm:translate-x-0 "
      aria-label="Sidebar"
    >
      <div className="p-2 pt-4 ml-4 bg-magenta h-[95%] shadow-md rounded-md">
        <div className="h-full px-3 pb-4 bg-magenta dark:bg-light">
          <p className="text-[12px] mb-2 pl-2 text-white font-bold opacity-50">GESTIÓN INTERNA</p>
          <ul className="space-y-1 font-medium">
            <RouterElement
              url="/admin/dashboard"
              classes={`${location.pathname === '/admin/dashboard' ? selected : noSelected}`}
            >
              <p>Dashboard</p>
            </RouterElement>

            {/* Gestión de usuarios */}
            <li>
              <button
                type="button"
                onClick={() => {
                  setIsUserManagementOpen(!isUserManagementOpen);
                }}
                className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-light hover:text-magenta"
              >
                <span className="flex-1 text-left rtl:text-right whitespace-nowrap">
                  Grupos y Personas
                </span>
                {!isUserManagementOpen ? (
                  <MdOutlineKeyboardArrowDown />
                ) : (
                  <MdOutlineKeyboardArrowUp />
                )}
              </button>
              {isUserManagementOpen && (
                <ul className="py-2">
                  <RouterElement
                    url="/admin/users/admins"
                    classes={`${
                      location.pathname === '/admin/users/admins' ? selectedSub : noSelectedSub
                    }`}
                    item
                  >
                    <p>Administradores</p>
                  </RouterElement>

                  <RouterElement
                    url="/admin/users/clients"
                    classes={`${
                      location.pathname === '/admin/users/clients' ? selectedSub : noSelectedSub
                    }`}
                    item
                  >
                    <p>Clientes</p>
                  </RouterElement>

                  <RouterElement
                    url="/admin/users/artists"
                    classes={`${
                      location.pathname === '/admin/users/artists' ? selectedSub : noSelectedSub
                    }`}
                    item
                  >
                    <p>Artistas</p>
                  </RouterElement>

                  {/* <RouterElement
									url="/admin/users"
									classes={`${location.pathname === '/admin/users' ? selectedSub : noSelectedSub}`}
									item
								>
									<p>Ver todos</p>
								</RouterElement> */}
                </ul>
              )}
            </li>

            <li>
              <button
                type="button"
                onClick={() => {
                  setIsServicesManagementOpen(!isServicesManagementOpen);
                }}
                className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-light hover:text-magenta"
              >
                <span className="flex-1 text-left rtl:text-right whitespace-nowrap">
                  <p>Gestión de Servicios</p>
                </span>
                {!isServicesManagementOpen ? (
                  <MdOutlineKeyboardArrowDown />
                ) : (
                  <MdOutlineKeyboardArrowUp />
                )}
              </button>
              {isServicesManagementOpen && (
                <ul className="py-2">
                  <RouterElement
                    url="/admin/art-and-services/characteristics"
                    classes={`${
                      location.pathname === '/admin/art-and-services/characteristics'
                        ? selectedSub
                        : noSelectedSub
                    }`}
                    item
                  >
                    <p>Características</p>
                  </RouterElement>
                  <RouterElement
                    url="/admin/art-and-services/services"
                    classes={`${
                      location.pathname === '/admin/art-and-services/services'
                        ? selectedSub
                        : noSelectedSub
                    }`}
                    item
                  >
                    <p>Servicios</p>
                  </RouterElement>
                </ul>
              )}
            </li>

            <RouterElement
              url="/admin/commissions"
              classes={`${location.pathname === '/admin/commissions' ? selected : noSelected}`}
            >
              <p>Comisiones</p>
            </RouterElement>
            <RouterElement
              url="/admin/matches"
              classes={`${location.pathname === '/admin/matches' ? selected : noSelected}`}
            >
              Requerimientos
            </RouterElement>

            <li>
              <button
                type="button"
                onClick={() => {
                  setIsUserTransacionOpen(!isUserTransactionOpen);
                }}
                className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-light hover:text-magenta"
              >
                <span className="flex-1 text-left rtl:text-right whitespace-nowrap">
                  Transacciones
                </span>
                {!isUserManagementOpen ? (
                  <MdOutlineKeyboardArrowDown />
                ) : (
                  <MdOutlineKeyboardArrowUp />
                )}
              </button>
              {isUserTransactionOpen && (
                <ul className="py-2">
                  <RouterElement
                    url="/admin/transaction/records"
                    classes={`${
                      location.pathname === '/admin/transaction/records'
                        ? selectedSub
                        : noSelectedSub
                    }`}
                    item
                  >
                    <p className='text-left whitespace-nowrap'>Registro transacciones</p>
                  </RouterElement>

                  <RouterElement
                    url="/admin/transaction/statistics"
                    classes={`${
                      location.pathname === '/admin/transaction/statistics'
                        ? selectedSub
                        : noSelectedSub
                    }`}
                    item
                  >
                    <p>Estadísticas</p>
                  </RouterElement>
                </ul>
              )}
            </li>

            <RouterElement
              url="/admin/statistics"
              classes={`${location.pathname === '/admin/statistics' ? selected : noSelected}`}
            >
              <p> Estadísticas Generales</p>
            </RouterElement>
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebarComponent;
