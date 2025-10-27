'use client';

import PropTypes from 'prop-types';
import { HiHome, HiChevronRight } from 'react-icons/hi';

function BreadcrumbElement({ items }) {
	return (
		<nav className="flex mt-1 mb-4" aria-label="Breadcrumb">
			<ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse overflow-hidden">
				{items.map((item, index) => (
					<li
						key={index}
						aria-current={index === items.length - 1 ? 'page' : undefined}
						className="max-w-[10rem] sm:max-w-[12rem] md:max-w-[20rem] truncate"
					>
						<div className="flex items-center">
							{/* Renderiza <HiHome /> en el primer ítem, <HiChevronRight /> para los demás */}
							{index === 0 ? (
								<HiHome className="w-4 h-4 me-2 text-medium shrink-0" aria-hidden="true" />
							) : (
								<HiChevronRight className="w-4 h-4 mx-1 text-medium shrink-0" aria-hidden="true" />
							)}
							{/* Renderiza un enlace o texto dependiendo de si hay un href */}
							{index === items.length - 1 ? (
								<span className="ms-1 text-[0.75rem] tracking-wider uppercase font-medium text-medium md:ms-2 dark:text-medium truncate">
									{item.label}
								</span>
							) : item.href ? (
								<a
									href={item.href}
									className="ms-1 text-[0.75rem] tracking-wider uppercase font-medium text-dark hover:text-primaryDark md:ms-2 dark:text-medium dark:hover:text-white truncate"
								>
									{item.label}
								</a>
							) : (
								<span className="ms-1 text-[0.75rem] tracking-wider uppercase font-medium text-medium md:ms-2 dark:text-medium truncate">
									{item.label}
								</span>
							)}
						</div>
					</li>
				))}
			</ol>
		</nav>
	);
}

export default BreadcrumbElement;

BreadcrumbElement.propTypes = {
	items: PropTypes.arrayOf(
		PropTypes.shape({
			label: PropTypes.string.isRequired, // El texto del breadcrumb
			href: PropTypes.string // La URL del breadcrumb (opcional)
		})
	).isRequired
};
