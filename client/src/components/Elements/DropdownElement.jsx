import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { MdEdit, MdDelete, MdInfo } from 'react-icons/md';
import { FaRegEye } from 'react-icons/fa';

// Hook personalizado para detectar clics fuera del dropdown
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

const DropdownElement = ({
	options,
	size = 'm',
	text = 'Opciones',
	labelAlign = 'right' // Ahora definimos el valor predeterminado aquí
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef(null);

	// Tamaños disponibles
	const sizeClasses = {
		xs: 'text-[10px]',
		s: 'text-sm',
		m: 'text-base',
		l: 'text-lg',
		xl: 'text-sm lg:text-xl'
	};
	const sizeClassesLabel = {
		xs: 'text-[12px]',
		s: 'text-[12px]',
		m: 'text-[14px]',
		l: 'text-[14px]',
		xl: 'text-[14px]'
	};

	// Mapeo de íconos
	const iconMap = {
		edit: <MdEdit />,
		delete: <MdDelete />,
		view: <FaRegEye />,
		info: <MdInfo />
	};

	// Cierra el dropdown al hacer clic fuera
	useOutsideClick(dropdownRef, () => setIsOpen(false));

	const toggleDropdown = () => setIsOpen(!isOpen);

	const handleOptionClick = (action) => {
		action(); // Ejecuta la acción asociada con la opción
		setIsOpen(false); // Cierra el dropdown después de la acción
	};

	// Definir clases de alineación de etiqueta según la propiedad labelAlign
	const labelAlignClasses = {
		left: 'text-left justify-start',
		center: 'text-center justify-center',
		right: 'flex justify-end text-right'
	};

	return (
		<div className="relative inline-block" ref={dropdownRef}>
			<button
				onClick={toggleDropdown}
				className={`px-4 py-2 border border-medium text-medium rounded-lg hover:border-dark  hover:text-dark transition-all focus:ring-1 focus-ring-dark bg-white shadow-md  ${sizeClasses[size]}`}
			>
				{text}
			</button>
			{isOpen && (
				<div
					className={`absolute right-0 mt-1 bg-white rounded-md shadow-lg z-10 ${sizeClassesLabel[size]}`}
				>
					<ul>
						{options.map((option, index) => (
							<li
								key={index}
								onClick={() => handleOptionClick(option.action)}
								className={`flex items-center px-4 py-2 text-dark hover:bg-light rounded-md cursor-pointer whitespace-nowrap ${labelAlignClasses[labelAlign]}`}
							>
								{/* Mostrar ícono si está definido */}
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

DropdownElement.propTypes = {
	options: PropTypes.arrayOf(
		PropTypes.shape({
			label: PropTypes.string, // Texto visible
			action: PropTypes.func, // Acción asociada
			icon: PropTypes.oneOf(['edit', 'delete', 'view', 'info']), // Opcional: ícono como string
			labelAlign: PropTypes.oneOf(['left', 'center', 'right']) // Alineación de la etiqueta
		})
	).isRequired,
	size: PropTypes.oneOf(['xs', 's', 'm', 'l', 'xl']), // Tamaño del dropdown
	text: PropTypes.string,
	labelAlign: PropTypes.oneOf(['left', 'center', 'right']) // Alineación predeterminada
};

export default DropdownElement;
