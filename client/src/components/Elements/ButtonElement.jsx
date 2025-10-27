/* eslint-disable react/prop-types */
import PropTypes from 'prop-types';
import classNames from 'classnames';

// Importa los íconos que quieres usar
import { MdAddCircleOutline, MdOutlineSearch, MdOutlineRemoveRedEye, MdEdit } from 'react-icons/md';

import { FaGoogle, FaFacebookF, FaEdit } from 'react-icons/fa';
import { FaRegTrashCan } from 'react-icons/fa6';

import React from 'react';

const ButtonElement = ({
  text = '',
  size = 'm',
  icon = null,
  iconAlign = 'left', // Prop para la alineación del ícono
  textAlign = 'center', // Prop para la alineación del texto
  variant = 'magenta',
  length = '',
  onClick = () => {},
  disabled = false,
  loading = false,
  outlineHover = false,
  transparent = false
}) => {
  const iconMap = {
    invitation: <MdAddCircleOutline />,
    google: <FaGoogle />,
    facebook: <FaFacebookF />,
    delete: <FaRegTrashCan />,
    edit: <MdEdit />,
    search: <MdOutlineSearch />,
    preview: <MdOutlineRemoveRedEye />
  };

  // Tamaños del ícono responsivos
  const iconSize = {
    xs: 12,
    s: 16,
    m: 20,
    l: 28,
    xl: 32,
    xxl: 32
  };

  // Tamaños del botón con clases responsivas
  const sizeClasses = {
    xs: 'px-1 py-1 text-[10px] leading-4',
    s: 'px-1 py-1 text-sm md:px-2 md:py-2',
    m: 'px-2 py-2 text-base md:px-4 md:py-3',
    l: 'px-2 py-2 text-xs lg:px-8 lg:py-5 lg:text-xl w-full lg:w-auto',
    xl: 'px-8 py-5 text-xl lg:px-10 lg:py-6 lg:text-2xl',
    xxl: 'px-8 py-5 text-xl lg:px-10 lg:py-4 lg:text-2xl'
  };

  // Variantes del botón
  const variantClasses = {
    register: `bg-magenta text-white p-4 rounded-xl`,
    login: `text-white p-2 rounded-xl`,
    primary: `bg-primary text-white border border-primary focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
      (outlineHover
        ? 'hover:bg-white hover:border-primary hover:text-primary'
        : 'hover:bg-primaryDark hover:border-primaryDark hover:text-white',
      transparent ? 'opacity-0 cursor-default' : '')
    }`,
    magenta: `bg-magenta text-white border border-magenta focus:ring-2 focus:ring-offset-2 focus:ring-magenta ${
      (outlineHover
        ? 'hover:bg-white hover:border-magenta hover:text-magenta'
        : 'hover:bg-primaryDark hover:border-primaryDark hover:text-white',
      transparent ? 'opacity-0 cursor-default' : '')
    }`,
    magentaOutline: `bg-white text-magenta border border-magenta focus:ring-2 focus:ring-offset-2 focus:ring-magenta hover:bg-magenta hover:border-magenta hover:text-white`,
    greenOutline: `bg-white text-aquaMarine border border-aquaMarine focus:ring-2 focus:ring-offset-2 focus:ring-aquaMarine hover:bg-aquaMarine hover:border-aquaMarine hover:text-white`,

    green: `bg-aquaMarine text-white border border-aquaMarine focus:ring-2 focus:ring-offset-2 focus:ring-aquaMarine ${
      (outlineHover
        ? 'hover:bg-white hover:border-aquaMarine hover:text-aquaMarine'
        : 'hover:bg-primaryDark hover:border-primaryDark hover:text-white',
      transparent ? 'opacity-0 cursor-default' : '')
    }`,
    reversedPrimary: `bg-primary text-white border border-primary focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
      (outlineHover
        ? 'hover:bg-white hover:border-primary hover:text-primary'
        : 'hover:bg-primaryDark hover:border-primaryDark hover:text-white',
      transparent ? 'opacity-0 cursor-default' : '')
    }`,
    primaryOutline: `bg-white text-primary border border-primary focus:ring-2 focus:ring-offset-2 focus:ring-primary hover:bg-primaryDark hover:border-primaryDark hover:text-white`,
    secondary: `bg-secondary text-white border border-secondary focus:ring-2 focus:ring-offset-2 focus:ring-secondary  ${
      outlineHover
        ? 'hover:bg-white hover:border-secondary hover:text-secondary'
        : 'hover:bg-secondaryDark hover:border-secondaryDark hover:text-white'
    } `,
    secondaryOutline: `bg-white text-secondary border border-secondary focus:ring-2 focus:ring-offset-2 focus:ring-secondary hover:bg-secondaryDark hover:border-secondaryDark hover:text-white`,
    gray: `bg-medium text-white border border-medium focus:ring-2 focus:ring-offset-2 focus:ring-medium  ${
      outlineHover
        ? 'hover:bg-white hover:border-medium hover:text-medium'
        : 'hover:bg-dark hover:border-dark hover:text-light'
    }  `,
    ghost: `bg-transparent text-dark border border-transparent focus:ring-2 focus:ring-offset-2 focus:ring-medium ${
      outlineHover ? 'hover:bg-transparent hover:border-black hover:text-black' : 'hover:text-black'
    }  `,
    danger: `bg-danger text-white border border-danger focus:ring-2 focus:ring-offset-2 focus:ring-danger  ${
      outlineHover
        ? 'hover:bg-transparent hover:border-danger hover:text-danger'
        : 'hover:bg-dangerDark hover:border-dangerDark hover:text-white'
    } `,
    success: `bg-success text-white border border-success focus:ring-2 focus:ring-offset-2 focus:ring-success ${
      outlineHover
        ? 'hover:bg-transparent hover:border-success hover:text-success'
        : 'hover:bg-successDark hover:border-successDark hover:text-white'
    }`,
    warning: `bg-warning text-white border border-warning focus:ring-2 focus:ring-offset-2 focus:ring-warning  ${
      outlineHover
        ? 'hover:bg-transparent hover:border-warning hover:text-warning'
        : 'hover:bg-warningDark hover:border-warningDark hover:text-white'
    }`
  };

  const textAlignClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end'
  };

  const buttonClasses = classNames(
    'uppercase rounded focus:outline-none transition duration-150',
    { [sizeClasses[size]]: !loading },
    { [variantClasses[variant]]: !loading },
    { 'cursor-pointer': !disabled },
    { 'cursor-not-allowed': !disabled },
    { 'w-full': length === 'full' },
    { 'opacity-50 cursor-not-allowed': disabled || loading }
  );

  return (
    <button className={buttonClasses} onClick={onClick} disabled={disabled || loading}>
      {loading ? (
        <div
          role="status"
          className="flex focus:ring-successDark items-center text-sm justify-center animate-pulse "
        >
          <div className="h-10 bg-light rounded-md  w-full"></div>
          <span className="sr-only text-dark">Loading...</span>
        </div>
      ) : (
        <div
          className={classNames(
            'flex items-center',
            {
              'flex-row gap-1': iconAlign === 'left',
              'flex-row-reverse gap-1': iconAlign === 'right'
            },
            [textAlignClasses[textAlign]]
          )}
        >
          {text && <span className="whitespace-nowrap overflow-hidden text-ellipsis">{text}</span>}
          {icon && <span>{React.cloneElement(iconMap[icon], { size: iconSize[size] })}</span>}
        </div>
      )}
    </button>
  );
};

ButtonElement.propTypes = {
  text: PropTypes.string,
  size: PropTypes.oneOf(['xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl']),
  variant: PropTypes.oneOf([
    'primary',
    'secondary',
    'gray',
    'ghost',
    'danger',
    'success',
    'warning',
    'primaryOutline',
    'secondaryOutline',
    'register',
    'login',
    'magenta',
    'magentaOutline',
    'green',
    'greenOutline'
  ]),
  length: PropTypes.oneOf(['', 'full']),
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  outlineHover: PropTypes.bool,
  loading: PropTypes.bool, // Define el tipo de prop para el estado de carga
  icon: PropTypes.string, // Propiedad opcional para el ícono
  iconAlign: PropTypes.oneOf(['left', 'right']), // Prop para la alineación del ícono
  textAlign: PropTypes.oneOf(['left', 'center', 'right']) // Prop para la alineación del texto
};

export default ButtonElement;
