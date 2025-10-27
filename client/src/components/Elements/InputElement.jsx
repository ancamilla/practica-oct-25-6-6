import { useEffect, useState } from 'react';

const InputElement = ({
  type = 'text',
  size = 'm',
  placeholder,
  name,
  label,
  error = false,
  errorMessage = '',
  disabled = false,
  required = false,
  value,
  onChange,
  addBtn = false,
  addFunction,
  max = null,
  isPercent = false,
  height = 'h-20',
  isRut = false
}) => {
  const [inputValue, setInputValue] = useState(value || '');

  useEffect(() => {
    setInputValue(value || '');
  }, [value]);

  const sizeClasses = {
    s: 'h-8 text-sm',
    m: 'h-10 text-base',
    l: 'h-12 text-lg',
    xl: 'h-14 text-xl'
  };

  const borderClass = error
    ? 'border-danger focus:ring-danger focus:border-danger  rounded-lg'
    : 'border-medium focus:ring-aquaMarine focus:border-aquaMarine rounded-lg';

  const borderClassInputTel = error
    ? 'border-r border-danger focus:ring-danger focus:border-danger rounded-r-lg'
    : 'border-medium focus:ring-aquaMarine focus:border-aquaMarine rounded-r-lg';

  const borderClassLabelTel = error
    ? 'border-danger focus:ring-danger focus:border-danger border-r-0 rounded-l-lg'
    : 'border-medium focus:ring-aquaMarine focus:border-aquaMarine border-r-0 rounded-l-lg';

  const borderClassInputPercent = error
    ? 'border-l border-danger focus:ring-danger focus:border-danger rounded-l-lg'
    : 'border-medium focus:ring-aquaMarine focus:border-aquaMarine rounded-l-lg';

  const borderClassLabelPercent = error
    ? 'border-danger focus:ring-danger focus:border-danger border-l-0 rounded-r-lg'
    : 'border-medium focus:ring-aquaMarine focus:border-aquaMarine border-l-0 rounded-r-lg';

  const formatNumberWithThousandSeparator = (num) => {
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); // Agrega puntos como separador de miles
  };
  const formatRut = (rut) => {
    rut = rut.replace(/[^0-9kK]/g, ''); // Permite solo números y la 'k' (mayúscula o minúscula)

    if (rut.length > 1) {
      const num = rut.slice(0, -1);
      const dv = rut.slice(-1);
      return `${formatNumberWithThousandSeparator(num)}-${dv}`;
    }
    return rut;
  };

  const handleInputChange = (e) => {
    let newValue = e.target.value;

    if (isRut) {
      newValue = formatRut(newValue); // Aplica formato RUT
    } else if (isPercent) {
      newValue = newValue.replace(/[^0-9.]/g, ''); // Permite solo números y punto decimal

      // Asegura que solo haya un punto decimal
      const decimalCount = (newValue.match(/\./g) || []).length;
      if (decimalCount > 1) {
        newValue = newValue.slice(0, -1); // Elimina el último punto ingresado
      }

      if (newValue) {
        let numericValue = parseFloat(newValue);

        // Validación de límites (mínimo 0, máximo 100)
        if (isNaN(numericValue) || numericValue < 0 || newValue == '.') {
          numericValue = 0;
        } else if (numericValue > 100) {
          numericValue = 100;
        }

        // Permite que el usuario escriba el punto pero no formatea aún
        if (newValue.endsWith('.')) {
          newValue = newValue;
        } else {
          // **Asegurar solo 1 decimal**
          newValue = numericValue.toFixed(1).replace(/\.0$/, ''); // Quita ".0" si no es necesario
        }
      }
    } else if (type === 'number') {
      newValue = newValue.replace(/\D/g, ''); // Solo números

      let numericValue = parseInt(newValue, 10) || 0; // Convierte a número

      if (numericValue > 40000000) {
        numericValue = 40000000;
      }

      newValue = formatNumberWithThousandSeparator(numericValue.toString()); // Aplica formato de miles
    } else if (type === 'tel') {
      newValue = newValue.replace(/\D/g, ''); // **Solo permite números**
    }

    setInputValue(newValue);
    onChange && onChange({ target: { name, value: newValue } });
  };

  return (
    <div className="relative">
      <label
        htmlFor={name}
        className="flex text-sm items-center font-medium text-dark dark:text-white "
      >
        <span className="flex items-center gap-1 mb-1">
          {label} {required && <span className="text-danger">*</span>}
        </span>
        {error && errorMessage && (
          <p className="ml-2 text-xs font-semibold text-danger dark:text-danger top-full">
            {errorMessage}
          </p>
        )}
      </label>

      <div className={`relative ${addBtn ? 'flex justify-between gap-1' : ''}`}>
        <div className="flex items-center">
          {type === 'tel' && (
            <p
              className={`whitespace-nowrap text-dark block border bg-light p-2.5 ${sizeClasses[size]} ${borderClassLabelTel}`}
            >
              +56
            </p>
          )}

          <input
            type={type === 'number' ? 'text' : type} // Evitar flechas en inputs numéricos
            name={name}
            placeholder={placeholder}
            id={name}
            max={max !== null ? max : undefined}
            disabled={disabled}
            required={required}
            value={inputValue}
            onChange={handleInputChange}
            className={`${sizeClasses[size]} ${
              type === 'tel'
                ? borderClassInputTel
                : isPercent
                ? borderClassInputPercent
                : borderClass
            } ${disabled ? 'bg-light cursor-not-allowed' : 'bg-extraLight'}
            text-dark block w-full p-2.5 pr-8 focus:ring-aquaMarine ${
              error
                ? 'dark:focus:ring-danger dark:focus:border-danger'
                : 'dark:focus:ring-aquamarine dark:focus:border-aquamarine'
            }`}
          />
          {isPercent && (
            <p
              className={`whitespace-nowrap text-dark block border bg-light py-3 px-4 ${sizeClasses[size]} ${borderClassLabelPercent}`}
            >
              %
            </p>
          )}
        </div>

        {addBtn && (
          <button
            className="p-2 rounded-lg bg-magenta text-extraLight cursor-pointer hover:bg-primaryDark"
            onClick={addFunction}
          >
            Agregar
          </button>
        )}
      </div>
    </div>
  );
};

export default InputElement;
