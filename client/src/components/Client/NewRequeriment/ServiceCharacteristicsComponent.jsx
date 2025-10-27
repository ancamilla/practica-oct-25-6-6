/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import InputElement from '../../Elements/InputElement.jsx';
import MultiSelectElement from '../../Elements/MultiSelectElement.jsx';

const ServiceCharacteristicsComponent = ({
  values,
  serviceCharacteristics,
  onCharacteristicChange,
  loading,
  error = false,
  resetTrigger
}) => {
  const [selectedValues, setSelectedValues] = useState({});

  useEffect(() => {
    if (values) {
      values.map(({ characteristicsId, value }) => {
        handleChange(characteristicsId, value);
      });
    }
  }, [values]);

  useEffect(() => {
    setSelectedValues({});
  }, [resetTrigger]);

  const modifyOptionsWithValue = (options) =>
    options.map((option) => ({
      ...option,
      label: option.name,
      value: option.name
    }));

  // Manejo de cambios para MultiSelect y Input
  const handleChange = (characteristicId, value) => {
    setSelectedValues((prevState) => {
      const newState = { ...prevState, [characteristicId]: value };
      onCharacteristicChange(characteristicId, value); // Informar al componente padre
      return newState;
    });
  };

  if (loading) {
    return <></>;
  }

  return (
    <div className="w-full flex flex-col justify-center gap-3">
      {serviceCharacteristics?.map((characteristic, index) => (
        <div key={index} className="flex w-full items-center justify-between">
          <div className="flex flex-col md:flex-row md:justify-between gap-3 w-full md:items-center">
            <div className="flex items-center gap-2">
              <div className="min-w-2 min-h-2 w-2 h-2 bg-secondaryLight rounded-full" />
              <p className="text-sm whitespace-nowrap">{characteristic?.characteristics?.name}:</p>
            </div>
            <div className="w-full md:max-w-[75%] md:w-[75%]">
              {/* Tipo 1 y 2: MultiSelect */}
              {[1, 2].includes(characteristic?.characteristics?.type) && (
                <MultiSelectElement
                  options={modifyOptionsWithValue(characteristic?.characteristics?.options)}
                  value={selectedValues[characteristic?.characteristics.id] || []}
                  error={error?.[characteristic?.characteristics?.id] || false} // Error específico
                  onChange={(selectedOptions) =>
                    handleChange(characteristic?.characteristics?.id, selectedOptions)
                  }
                  placeholder="Seleccione opciones"
                  isMultiple={characteristic?.characteristics?.type === 1}
                  errorMessage="Seleccione al menos una opción"
                />
              )}

              {/* Tipo 3 y 4: Input */}
              {[3, 4].includes(characteristic?.characteristics?.type) && (
                <InputElement
                  errorMessage="Requerido"
                  type={characteristic?.characteristics?.type === 3 ? 'text' : 'number'}
                  size="m"
                  error={error?.[characteristic?.characteristics?.id] || false} // Error específico
                  placeholder={`Ingrese ${characteristic?.characteristics?.name}`}
                  value={selectedValues[characteristic?.characteristics?.id] || ''}
                  onChange={(e) =>
                    handleChange(characteristic?.characteristics?.id, e.target.value)
                  }
                />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ServiceCharacteristicsComponent;
