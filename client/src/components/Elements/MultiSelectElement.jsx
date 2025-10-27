import PropTypes from 'prop-types';
import classNames from 'classnames';
import { useState, useRef, useEffect } from 'react';

const MultiSelectElement = ({
  options = [],
  placeholder = 'Select multiple options...',
  value = [],
  onChange = () => {},
  disabled = false,
  toggleClasses = '',
  dropdownClasses = '',
  optionClasses = '',
  extraMarkup = null,
  label = '',
  required = false,
  isMultiple = true, // Default value for isMultiple
  error = false,
  errorMessage = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleToggleDropdown = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleSelectOption = (optionValue) => {
    if (isMultiple) {
      // Si es múltiple, agregamos o quitamos la opción
      const isSelected = value.includes(optionValue);
      const newValue = isSelected
        ? value.filter((v) => v !== optionValue) // Si ya está seleccionado, lo quitamos
        : [...value, optionValue]; // Si no está seleccionado, lo agregamos

      onChange(newValue);
    } else {
      // Si no es múltiple, solo seleccionamos una opción
      onChange([optionValue]);
      setIsOpen(false); // Cerrar el dropdown al seleccionar
    }
  };

  // Cierra el dropdown al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Botón para abrir/cerrar el dropdown */}
      <label htmlFor={name} className="text-sm flex font-medium text-dark dark:text-white">
        <span className="flex items-center gap-1 mb-1">
          {label}
          {required && <span className="text-danger">*</span>}
        </span>
        {error && errorMessage && (
          <p className="ml-1 font-semibold text-danger dark:text-danger top-full">{errorMessage}</p>
        )}
      </label>
      <button
        type="button"
        disabled={disabled}
        onClick={handleToggleDropdown}
        className={`${disabled ? 'pointer-events-none opacity-50' : ''}
  relative h-10 items-center ps-3 pe-9 flex gap-x-2 text-nowrap w-full cursor-pointer border ${
    error ? 'border-danger' : 'border-medium'
  }  rounded-lg text-start text-sm focus:outline-none focus:border-aquaMarine focus:ring-1 focus:ring-aquaMarine
  ${toggleClasses}`}
      >
        {/* Mostrar los elementos seleccionados o el texto del placeholder */}
        {isMultiple ? (
          `${value.length} seleccionados`
        ) : value?.length > 0 ? (
          // Si no es múltiple, mostrar el nombre del primer seleccionado
          options.find((option) => option.value === value[0])?.label || placeholder
        ) : (
          <span className="text-dark text-base tracking-wide opacity-80">{placeholder}</span>
        )}

        {extraMarkup || (
          <div className="absolute top-1/2 end-3 -translate-y-1/2">
            <svg
              className="shrink-0 size-3.5 text-medium dark:text-medium"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m7 15 5 5 5-5" />
              <path d="m7 9 5-5 5 5" />
            </svg>
          </div>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className={classNames(
            'max-h-[10rem] absolute mt-2 z-50 w-full  bg-white border border-medium rounded-lg overflow-hidden overflow-y-auto',
            '[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-light [&::-webkit-scrollbar-thumb]:bg-gray-300',
            'dark:[&::-webkit-scrollbar-track]:bg-dark dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500 dark:bg-dark dark:border-dark',
            dropdownClasses
          )}
        >
          {/* Verificar si hay opciones */}
          {options.length > 0 ? (
            options.map(({ label, value: optionValue }) => (
              <div
                key={optionValue}
                className={classNames(
                  'py-2 px-4 w-full text-sm text-dark cursor-pointer hover:bg-light focus:outline-none focus:bg-light dark:bg-dark dark:hover:bg-neutral-800 dark:text-neutral-200 dark:focus:bg-neutral-800',
                  optionClasses,
                  {
                    'bg-primaryLight dark:bg-white': value?.includes(optionValue) && isMultiple, // Para selección múltiple
                    'bg-primaryLight dark:bg-neutral-500': !isMultiple && value[0] === optionValue // Para selección única
                  }
                )}
                onClick={() => handleSelectOption(optionValue)}
              >
                <span>{label}</span>
              </div>
            ))
          ) : (
            <div className="py-2 px-4 text-sm text-dark dark:text-neutral-400">
              No hay opciones disponibles
            </div>
          )}
        </div>
      )}
    </div>
  );
};

MultiSelectElement.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
    })
  ).isRequired,
  error: PropTypes.bool,
  placeholder: PropTypes.string,
  value: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.string, PropTypes.number])),
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  toggleClasses: PropTypes.string,
  errorMessage: PropTypes.string,
  dropdownClasses: PropTypes.string,
  optionClasses: PropTypes.string,
  extraMarkup: PropTypes.node,
  label: PropTypes.string,
  required: PropTypes.bool,
  isMultiple: PropTypes.bool // Nueva prop para controlar si es múltiple o no
};

export default MultiSelectElement;
