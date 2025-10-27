import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/userContext.jsx';
import { verifyUserLogin } from '../../services/AuthServices.js';
import UserInfoNavbarComponent from '../Navbar/UserInfoNavbarComponent.jsx';
import { FaArrowDown, FaCheck } from 'react-icons/fa6';

const FirstPageComponent = () => {
  const { user } = useUser();

  const [isAuthState, setIsAuthState] = useState({ isAuth: false, roleId: null });
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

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

  const navigate = useNavigate();

  const handleRegister = () => {
    navigate('/register');
  };


  const handleScroll = () => {
    window.scrollTo({
      top: window.innerHeight * 0.85, // 90% de la altura de la ventana
      behavior: 'smooth' // Animación suave
    });
  };
//editar color de fondo primer componente linea 57 (bg-black) y 75 (bg-black bg-opacity-60)
  return (
    <div className="relative z-20 h-[75vh] md:h-[90vh] w-screen px-[1rem] py-[1rem] bg-black">
      {/* Imagen de fondo */}
      <img
        className="absolute inset-0 w-full h-full object-cover z-[-1] opacity-[0.5]"
        src={'/assets/images/landing/plantilla_Creatimatch.jpg'}
        alt="user photo"
      />

      <div className="hidden md:block absolute bottom-[-1.5rem] left-0 w-screen ">
        <div onClick={handleScroll} className="flex relative justify-center z-[80]">
          <div
            onClick={handleScroll}
            className="bg-[#fd6608] relative cursor-pointer  p-4 rounded-full animate-bounce"
          >
            <FaArrowDown color="white" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-10 bg-black bg-opacity-60"></div>

      <div className="flex justify-between container w-full mx-auto ">
        <img
          className="h-[3rem] md:h-[5rem] relative z-50"
          src={'/assets/images/landing/logo-white.png'}
          alt="user photo"
        />

        {isAuthState.isAuth ? (
          <UserInfoNavbarComponent
            user={user}
            isAuthState={isAuthState}
            buttonRef={buttonRef}
            menuRef={menuRef}
            light={true}
            type={user.roleId == 1 ? 'admin' : user.roleId == 2 ? 'client' : 'artist'}
          />
        ) : (
          <div className="relative z-50">
            <div className="flex gap-2">
              <button
                onClick={handleLogin}
                className="bg-magenta xl:text-md text-sm border py-2 px-4 border-white text-white rounded"
              >
                Ingresa
              </button>
              <button
                onClick={handleRegister}
                className="hidden md:block bg-[#FFC24D] xl:text-md text-sm border py-2 px-4 border-[#FFC24D]  text-magenta rounded"
              >
                Regístrate
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-[2rem] relative z-50 w-full mx-auto container h-full">
        <div className="flex flex-col  md:gap-4 text-center  mt-[6rem] md:mt-[8rem]">
          <h2 className="text-white leading-[3rem] font-bold line text-5xl md:text-[5.2rem]">
            Tu idea merece ser creada
          </h2>
          <h4 className="text-white text-xl mt-8 md:text-4xl">
            Publica tu idea y encuentra al artista perfecto para realizarla
          </h4>
          <h4 className="text-white text-xl md:text-4xl font-bold">Tú defines el presupuesto</h4>
          {/* Checks */}
          <div className="flex justify-center gap-4 w-full text-white items-center mt-[2rem] text-[20px]">
            <div className="md:flex md:gap-[2rem] grid grid-cols-1lg:px-[14rem]">
              <div className="flex gap-1 items-center w-fit">
                <FaCheck color="red" />
                <p className="whitespace-nowrap">Modelo justo y transparente</p>
              </div>

              <div className="flex gap-1 items-center w-fit">
                <FaCheck color="red" />
                <p className="whitespace-nowrap">Sin suscripción anual</p>
              </div>
              <div className="flex gap-1 items-center w-fit">
                <FaCheck color="red" />
                <p className="whitespace-nowrap">Relación directa cliente-artista</p>
              </div>

              {/* <div className="flex gap-1 items-center">
                <FaCheck color="#73c3bc" />
                <p className="whitespace-nowrap">Relación directa cliente-artista</p>
              </div> */}
            </div>
          </div>

          <div className="cursor-pointer ">
          <button
            onClick={handleRegister}
            className="p-[1rem] mt-[2.5rem] text-xl md:text-2xl relative z-50 cursor-pointer
                      border border-blue-500 bg-blue-500 text-white rounded-xl font-bold
                      hover:text-blue-500 hover:bg-white hover:border-blue-500
                      transition focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-offset-2 focus-visible:ring-blue-500">
            ¡Regístrate Ahora!
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirstPageComponent;