/* eslint-disable react/prop-types */
import { useNavigate } from 'react-router-dom';

const RouterElement = ({ url, props = {}, options = {}, children, classes, item = false }) => {
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate(url, { ...options, state: props });
  };

  return (
    <li className={`group ${classes}`} onClick={handleNavigation}>
      {/* Cambia el fondo dinámicamente según el estado del li */}
      {item && (
        <div
          className={`w-2 h-2 rounded-full mr-2 transition-colors duration-200 ${
            classes.includes('bg-aquaMarine') ? 'bg-white' : 'bg-gray '
          }`}
        ></div>
      )}
      <button onClick={handleNavigation}>{children}</button>
    </li>
  );
};

export default RouterElement;
