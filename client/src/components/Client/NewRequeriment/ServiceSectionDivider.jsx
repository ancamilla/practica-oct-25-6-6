/* eslint-disable react/prop-types */

const ServiceSectionDivider = ({ title }) => {
	return (
		<div className="flex items-center w-full gap-2 opacity-50 uppercase text-xs tracking-wider">
			<span className="whitespace-nowrap">{title}</span>
			<div className="h-[1px] h-max-[1px] bg-secondaryLight w-full" />
		</div>
	);
};

export default ServiceSectionDivider;
