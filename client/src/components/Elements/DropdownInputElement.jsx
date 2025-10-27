/* eslint-disable react/prop-types */
import React, { useEffect, useRef, useState } from 'react';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';

const useOutsideClick = (ref, callback) => {
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (ref.current && !ref.current.contains(event.target)) {
				callback();
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [ref, callback]);
};

const DropdownInputElement = ({
  options = [],
  size = 'm',
  text = 'Opciones',
  labelAlign = 'left',
  placeholder = 'Seleccione una opción...',
  label = '',
  required = false,
  value = null,
  onChange,
  readonly = false // ← Agregado
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(value || null);
  const dropdownRef = useRef(null);

  const sizeClasses = {
    xs: 'text-[10px]',
    s: 'text-sm',
    m: 'text-base',
    l: 'text-lg',
    xl: 'text-xl'
  };
  const sizeClassesLabel = {
    xs: 'text-[12px]',
    s: 'text-[12px]',
    m: 'text-[14px]',
    l: 'text-[14px]',
    xl: 'text-[14px]'
  };

  useOutsideClick(dropdownRef, () => setIsOpen(false));

  const toggleDropdown = () => {
    if (!readonly) {
      setIsOpen(!isOpen);
    }
  };

  const isSelectedOption = (option) => selectedOption === option.name || value === option.name;

  const handleOptionClick = (option) => {
    if (!readonly) {
      setSelectedOption(option.name);
      onChange(option.name);
      setIsOpen(false);
    }
  };

  const labelAlignClasses = {
    left: 'text-left justify-start',
    center: 'text-center justify-center',
    right: 'flex justify-end text-right'
  };

  return (
    <div className="relative inline-block w-full" ref={dropdownRef}>
      <div className="relative">
        <label htmlFor={label} className="text-sm block font-medium text-dark dark:text-white">
          <span className="flex items-center gap-1 mb-1">
            {label}
            {required && <span className="text-danger">*</span>}
          </span>
        </label>
        <div
          onClick={toggleDropdown}
          className={`flex items-center gap-2 px-4 py-2 border rounded-lg w-full ${
            readonly
              ? 'bg-light text-dark cursor-not-allowed'
              : 'bg-extraLight text-dark cursor-pointer'
          } border-medium ${sizeClasses[size]}`}
        >
          <span className="absolute right-3">
            {!isOpen ? <MdOutlineKeyboardArrowDown /> : <MdOutlineKeyboardArrowUp />}
          </span>
          <span className="flex-1 text-left">{!value ? selectedOption || placeholder : value}</span>
        </div>
      </div>
      {isOpen && !readonly && (
        <div
          className={`absolute right-0 mt-1 w-full bg-white rounded-md shadow-lg z-10 ${sizeClassesLabel[size]}`}
        >
          <ul>
            {options.map((option, index) => (
              <li
                key={index}
                onClick={() => handleOptionClick(option)}
                className={`flex items-center px-4 py-3 w-full text-dark hover:bg-light rounded-md cursor-pointer whitespace-nowrap ${
                  labelAlignClasses[labelAlign]
                } ${isSelectedOption(option) ? 'bg-light' : ''}`}
              >
                {option.icon && (
                  <span className="mr-2">
                    {React.cloneElement(iconMap[option.icon], {
                      size: 16
                    })}
                  </span>
                )}
                {option.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};


export default DropdownInputElement;
