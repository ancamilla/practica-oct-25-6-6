/* eslint-disable react/prop-types */
const CheckboxElement = ({
  checkedData,
  handleCheckboxChange,
  label,
  large = false,
  readonly = false
}) => {
  return (
    <div className="flex gap-2 items-center">
      <input
        type="checkbox"
        className={`${large && 'w-[2rem] text-xl rounded h-[2rem]'} ${readonly && 'focus:ring-0'}`}
        checked={checkedData}
        onChange={handleCheckboxChange}
        readOnly={readonly}
      />
      <label className={`${large ? 'text-xl' : 'text-sm'} `}>{label}</label>
    </div>
  );
};

export default CheckboxElement;
