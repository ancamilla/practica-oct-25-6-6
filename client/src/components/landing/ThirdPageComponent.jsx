import ArtisSvgIconComponent from '../svg/ArtisSvgIconComponent.jsx';
import { useNavigate } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa6';

const ThirdPageComponent = () => {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate('/register');
  };

  return (
    <div className="w-[75w] grid grid-cols-1 md:grid-cols-2 text-white">
      <div className="relative px-[2rem] md:px-[6rem] pb-[1rem] pt-[2rem] bg-blue-500">
        <h3 className="text-center relative flex gap-2 md:text-left items-center text-xl md:text-2xl mb-2">
          <p>Artistas</p>
        </h3>
        <h3 className="text-center md:text-left text-2xl mb-2"></h3>
        <div>
          <div className="ml-2  flex flex-col justify-between">
            <h3 className=" font-bold text-xl md:text-3xl mt-4">
              ¡Únete a la comunidad CreatiMatch y encuentra proyectos que se alineen con tu talento!
            </h3>
            <div>
              {/*  */}
              <div className="my-4">
                <div className="flex gap-2 text-md my-2">
                  <div className="mt-1">
                    <FaCheck color="white" />
                  </div>
                  <p>Conéctate con marcas y empresas que te necesiten.</p>
                </div>
                <div className="flex gap-2 text-md my-2">
                  <div className="mt-1">
                    <FaCheck color="white" />
                  </div>
                  <p>Descubre oportunidades laborales y proyectos creativos.</p>
                </div>
              </div>
              <div className="font-bold">El momento de impulsar tu carrera es ahora.</div>
              <button
                onClick={handleRegister}
                className="bg-white mb-4 mt-4 cursor-pointer p-2 text-black font-bold rounded-xl"
              >
                ¡Regístrate gratis!
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="relative px-[2rem] md:px-[6rem] pb-[4rem] md:pb-[1rem] pt-[2rem] bg-[#00bcf1] text-black">
        <h3 className="relative  text-center flex items-center  gap-2 md:text-left  text-xl md:text-2xl mb-2">
          <p className="py-2 ">Clientes</p>
        </h3>
        <div className="">
          <div className="ml-2 mt-4 flex flex-col justify-between ">
            <h3 className=" font-bold text-xl md:text-3xl ">
              ¡Encuentra el talento creativo perfecto para tu proyecto en CreatiMatch!
            </h3>
            <div className="mb-9 md:mb-0">
              {/*  */}
              <div className="my-4">
                <div className="flex  gap-2 text-md my-2">
                  <div className="mt-1 text-blue-500">
                    <FaCheck />
                  </div>
                  <p>Conéctate con marcas y empresas que te necesiten.</p>
                </div>
                <div className="flex gap-2 text-md my-2">
                  <div className="mt-1 text-blue-500">
                    <FaCheck />
                  </div>
                  <p>Descubre oportunidades laborales y proyectos creativos.</p>
                </div>
              </div>
              <div className="font-bold">Accede al talento que hará despegar tu proyecto.</div>
            </div>
            <div className="absolute bottom-8">
              <button
                onClick={handleRegister}
                className="bg-black mb-1 mt-4 cursor-pointer p-2 text-white font-bold rounded-xl"
              >
                ¡Regístrate gratis!
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThirdPageComponent;