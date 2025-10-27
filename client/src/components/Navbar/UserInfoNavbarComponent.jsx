import React, { useState, useEffect, useRef } from 'react';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';
import { GoHome, GoPerson } from 'react-icons/go';
import { CiLogout } from 'react-icons/ci';
import { useNavigate } from 'react-router-dom';
import RouterElement from './../Elements/RouterElement.jsx';
import { LuClipboardCheck } from 'react-icons/lu';

const UserInfoNavbarComponent = ({ user, type = 'admin', light = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const navigate = useNavigate();

  const selected2 =
    'flex items-center text-sm cursor-pointer w-full px-4 py-4 text-dark transition duration-75 group hover:bg-light ';

  const handleLogout = () => {
    localStorage.clear('user');
    navigate('/login');
  };

  // Manejar clics fuera del contenedor para cerrar el menú
  useEffect(() => {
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

  return (
    <div className="relative lg:flex items-center gap-2 cursor-pointer z-[60]">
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
                className={`w-9 h-9 rounded-full ${
                  user?.profileImage ? 'bg-transparent' : 'bg-white'
                } `}
                src={`${
                  user?.profileImage ? user?.profileImage : '/assets/images/ProfileImages.svg'
                } `}
                alt="user photo"
              />
            </div>
          </button>
          <p className={`text-sm tracking-wider ${light ? 'text-light' : 'text-dark'}`} role="none">
            {user?.name}
          </p>
          {!isOpen ? (
            <MdOutlineKeyboardArrowDown color={light ? 'white' : 'black'} />
          ) : (
            <MdOutlineKeyboardArrowUp color={light ? 'white' : 'black'} />
          )}
        </div>

        {/* Menú desplegable */}
        <div
          ref={menuRef}
          className={`${
            isOpen ? 'block' : 'hidden'
          } absolute w-[15rem] top-12 right-0 z-50 my-4 text-base list-none bg-white divide-y divide-light rounded shadow`}
          id="dropdown-user"
        >
          <div className="px-4 py-3" role="none">
            <p className="text-sm tracking-wide text-dark" role="none">
              {user?.name}
            </p>
            <p className="text-sm font-medium text-dark truncate dark:text-medium" role="none">
              {user?.email || ''}
            </p>
          </div>

          {type === 'admin' && (
            <ul role="none">
              <RouterElement url="/admin/dashboard" classes={selected2}>
                <div className="flex gap-2 tracking-wide items-center">
                  <GoHome size={22} />
                  <p>Dashboard</p>
                </div>
              </RouterElement>
              <div
                onClick={() => window.open('/terms-and-conditions', '_blank')}
                className="flex items-center text-sm cursor-pointer w-full px-4 py-4 text-dark transition duration-75 group hover:bg-light "
              >
                <div className="flex gap-2 tracking-wide items-center">
                  <LuClipboardCheck size={22} />
                  <p>Términos y condiciones</p>
                </div>
              </div>
              <li className={selected2} onClick={handleLogout}>
                <div className="flex gap-2 tracking-wide items-center">
                  <CiLogout size={22} />
                  <p>Cerrar Sesión</p>
                </div>
              </li>
            </ul>
          )}

          {type === 'client' && (
            <ul role="none">
              <RouterElement url="/dashboard" classes={selected2}>
                <div className="flex gap-2 tracking-wide items-center">
                  <GoHome size={22} />
                  <p>Dashboard</p>
                </div>
              </RouterElement>
              <RouterElement url="/my-profile" classes={selected2}>
                <div className="flex gap-2 tracking-wide items-center">
                  <GoPerson size={22} />
                  <p>Mi Perfil</p>
                </div>
              </RouterElement>
              <div
                onClick={() => window.open('/terms-and-conditions', '_blank')}
                className="flex items-center text-sm cursor-pointer w-full px-4 py-4 text-dark transition duration-75 group hover:bg-light "
              >
                <div className="flex gap-2 tracking-wide items-center">
                  <LuClipboardCheck size={22} />
                  <p>Términos y condiciones</p>
                </div>
              </div>
              <li className={selected2} onClick={handleLogout}>
                <div className="flex gap-2 tracking-wide items-center">
                  <CiLogout size={22} />
                  <p>Cerrar Sesión</p>
                </div>
              </li>
            </ul>
          )}

          {type === 'artist' && (
            <ul role="none">
              <RouterElement url="/artist/dashboard" classes={selected2}>
                <div className="flex gap-2 tracking-wide items-center">
                  <GoHome size={22} />
                  <p>Dashboard</p>
                </div>
              </RouterElement>
              <RouterElement url="/artist/my-profile" classes={selected2}>
                <div className="flex gap-2 tracking-wide items-center">
                  <GoPerson size={22} />
                  <p>Mi Perfil</p>
                </div>
              </RouterElement>
              <div
                onClick={() => window.open('/terms-and-conditions', '_blank')}
                className="flex items-center text-sm cursor-pointer w-full px-4 py-4 text-dark transition duration-75 group hover:bg-light "
              >
                <div className="flex gap-2 tracking-wide items-center">
                  <LuClipboardCheck size={22} />
                  <p>Términos y condiciones</p>
                </div>
              </div>
              <li className={selected2} onClick={handleLogout}>
                <div className="flex gap-2 tracking-wide items-center">
                  <CiLogout size={22} />
                  <p>Cerrar Sesión</p>
                </div>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserInfoNavbarComponent;
