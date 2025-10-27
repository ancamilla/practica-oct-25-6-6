/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import InputElement from '../../Elements/InputElement.jsx';

const ServiceContactComponent = ({ onContactChange, errors, values }) => {
  // Mantener el estado local para los valores de los inputs
  const [contact, setContact] = useState({});

  useEffect(() => {
    setContact(values);
  }, [values]);

  // Función para manejar los cambios en los inputs
  const handleInputChange = (field, value) => {
    setContact((prevState) => {
      const updatedContact = { ...prevState, [field]: value };
      onContactChange(updatedContact);
      return updatedContact;
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-1 gap-4 md:gap-6">
      <InputElement
        label="Nombre del contacto"
        type="text"
        placeholder="Nombre del contacto"
        required
        value={contact?.name}
        onChange={(e) => handleInputChange('name', e.target.value)}
        error={errors?.contactName}
        errorMessage="Nombre de contacto requerido"
      />
      <InputElement
        label="Télefono de contacto"
        type="tel"
        placeholder="Télefono de contacto"
        required
        value={contact?.phone}
        onChange={(e) => handleInputChange('phone', e.target.value)}
        error={errors?.contactPhone}
        errorMessage="Télefono de contacto requerido"
      />
      <InputElement
        label="Email de contacto"
        type="email"
        placeholder="Email de contacto"
        required
        value={contact?.email}
        onChange={(e) => handleInputChange('email', e.target.value)}
        error={errors?.contactEmail}
        errorMessage="Email de contacto requerido"
      />
    </div>
  );
};

export default ServiceContactComponent;
