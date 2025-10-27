/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { AiOutlineQuestionCircle } from 'react-icons/ai'; // Biblioteca para íconos

const LabelElement = ({
  label = '',
  text = '',
  textSize = 'text-2xl',
  tooltip = '' // Nuevo prop para el texto del tooltip
}) => {
  const [isNotValid, setIsNotValid] = useState(false);

  useEffect(() => {
    if (!text || text.length === 0) {
      setIsNotValid(true);
    } else {
      setIsNotValid(false);
    }
  }, [text]); // El efecto se ejecuta cada vez que cambie `text`

  return (
    <div className="relative">
      {/* Contenedor del label e ícono del tooltip */}
      <div className="flex items-center">
        <label className={`text-dark`}>{label}: </label>
        {tooltip && (
          <div className="relative group ml-1">
            <AiOutlineQuestionCircle
              className="text-gray-500 cursor-pointer hover:text-gray-700"
              size={20} // Tamaño del ícono
            />
            {/* Tooltip */}
            <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1 hidden group-hover:block bg-dark text-white text-sm rounded px-2 py-1 shadow-md z-10 min-w-[250px]">
              {tooltip}
            </span>
          </div>
        )}
      </div>
      {isNotValid && <span className="text-medium italic text-xl">Sin información</span>}
      {!isNotValid && <p className={`${textSize} tracking-wider font-semibold`}>{text}</p>}
    </div>
  );
};

export default LabelElement;
