/* eslint-disable react/prop-types */
const ProfileItemComponent = ({ data = null, label = '', align = 'left' }) => {
	return (
		<div className={`flex flex-col gap-1 ${align == 'left' ? '' : 'justify-end'}`}>
			<label
				className={`flex text-sm items-center font-medium text-dark dark:text-white opacity-80 ${
					align == 'left' ? '' : 'justify-end'
				}`}
			>
				{label}
			</label>
			{data ? <span>{data}</span> : <span className="text-medium italic">Sin información</span>}
		</div>
	);
};

export default ProfileItemComponent;
