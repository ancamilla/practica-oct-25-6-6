'use client';

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifyUserLogin } from '../../services/AuthServices.js';
import { useUser } from '../../context/userContext.jsx';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';
import ButtonElement from './../Elements/ButtonElement.jsx';
import RouterElement from './../Elements/RouterElement.jsx';

const PublicNavbarComponent = () => {
  const { user } = useUser();

  const [isOpen, setIsOpen] = useState(false);
  const [isAuthState, setIsAuthState] = useState({ isAuth: false, roleId: null });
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

  const handleLogin = () => {
    navigate('/login');
  };
  const handleRegister = () => {
    navigate('/register');
  };
  const handleLogout = () => {
    localStorage.clear('user');
    navigate('/login');
  };
  
  const selected =
    'flex items-center justify-center text-sm cursor-pointer w-full px-4 py-2 text-dark transition duration-75 group hover:bg-light ';

  return (
    <nav className="fixed top-0 py-2 z-50 w-full bg-white shadow">
      <div className="pr-2 lg:px-5 lg:pl-3 ">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start rtl:justify-end ">
            <a href="/" className="flex ms-2 md:me-24">
              <img className="w-20" src={'/assets/images/lateral-color.png'} alt="user photo" />
            </a>
          </div>
          {!isAuthState.isAuth && (
            <div className="flex items-center gap-2">
              <ButtonElement
                text="Ingresa"
                variant="login"
                outlineHover
                size="s"
                onClick={handleLogin}
              />
              <ButtonElement
                variant="register"
                text="Regístrate"
                size="s"
                onClick={handleRegister}
              />
            </div>
          )}
          {isAuthState.isAuth && (
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="flex items-center ms-3 relative">
                <div className="flex items-center gap-2" onClick={() => setIsOpen((prev) => !prev)}>
                  <button
                    ref={buttonRef}
                    type="button"
                    className="flex text-sm bg-dark rounded-full focus:ring-4 focus:ring-medium dark:focus:ring-medium"
                    aria-expanded={isOpen}
                  >
                    <span className="sr-only">Abrir el menú de usuario</span>
                    <div className="relative">
                      <img
                        className="w-9 h-9 rounded-full bg-white "
                        src={'/assets/images/ProfileImages.svg'}
                        alt="user photo"
                      />
                      {/* <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-2 -end-2 dark:border-dark">
												4
											</div> */}
                    </div>
                  </button>
                  <p className="text-sm text-dark dark:text-white" role="none">
                    {user?.name}
                  </p>
                  {!isOpen ? <MdOutlineKeyboardArrowDown /> : <MdOutlineKeyboardArrowUp />}
                </div>

                <div
                  ref={menuRef}
                  className={`${
                    isOpen ? 'block' : 'hidden'
                  } absolute top-12 right-0 z-50 my-4 text-base list-none bg-white divide-y divide-light rounded shadow dark:bg-dark dark:divide-medium`}
                  id="dropdown-user"
                >
                  <div className="px-4 py-3" role="none">
                    <p className="text-sm text-dark dark:text-white" role="none">
                      {user?.name}
                    </p>
                    <p
                      className="text-sm font-medium text-dark truncate dark:text-medium"
                      role="none"
                    >
                      {user?.email}
                    </p>
                  </div>
                  <ul className="" role="none">
                    <RouterElement url="/dashboard" classes={selected}>
                      <p>Dashboard</p>
                    </RouterElement>

                    <li className={selected} onClick={handleLogout}>
                      <p>Cerrar Sesion</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbarComponent;
