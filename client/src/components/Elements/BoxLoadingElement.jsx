import PropTypes from 'prop-types';

const BoxLoadingElement = ({
	columns = 1, // Número de cajas
	height = 'h-10', // Altura de cada caja
	width = 'w-full', // Ancho de cada caja
	spacing = 'space-y-4' // Espaciado entre cajas
}) => {
	return (
		<div className={`${spacing}`}>
			{Array.from({ length: columns }).map((_, index) => (
				<div key={index} className={`${height} ${width} bg-gray-300 animate-pulse rounded-md`} />
			))}
		</div>
	);
};

// PropTypes para validación de propiedades
BoxLoadingElement.propTypes = {
	columns: PropTypes.number, // Debe ser un número
	height: PropTypes.string, // Debe ser una clase válida de Tailwind (string)
	width: PropTypes.string, // Debe ser una clase válida de Tailwind (string)
	spacing: PropTypes.string // Debe ser una clase válida de Tailwind (string)
};

export default BoxLoadingElement;
