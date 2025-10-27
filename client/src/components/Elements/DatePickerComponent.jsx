/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
'use client';
import { Datepicker } from 'flowbite-react';
import { useEffect, useState } from 'react';

const DatePickerComponent = ({
  label = 'Ingrese una fecha',
  required = true,
  error = false,
  errorMessage = '',
  onDateChange,
  value
}) => {
  // Obtener la fecha actual
  const today = new Date();

  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    if (value) {
      const newDate = new Date(value);
      handleDateChange(newDate);
    } else {
      setSelectedDate(today);
      handleDateChange(today);
    }
  }, [value]);

  const handleDateChange = (date) => {
    setSelectedDate(date);
    onDateChange(date);
  };

  return (
    <div className="">
      <label htmlFor={name} className="flex text-sm font-medium text-dark dark:text-white">
        <span className="flex items-center gap-1 mb-1">
          {label}
          {required && <span className="text-danger">*</span>}
        </span>
        {error && errorMessage && (
          <p className="ml-2  font-semibold text-danger dark:text-danger top-full">
            {errorMessage}
          </p>
        )}
      </label>
      <Datepicker
        autoHide
        language="es-ES"
        minDate={today} // Establecer el minDate en hoy
        icon={false}
        className="w-full rounded-md focus:outline-none focus:ring-1 focus:ring-aquaMarine"
        value={selectedDate}
        onChange={handleDateChange}
        width={100}
      />
    </div>
  );
};

export default DatePickerComponent;
