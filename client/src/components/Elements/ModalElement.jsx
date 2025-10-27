/* eslint-disable react/prop-types */
import ButtonElement from './ButtonElement.jsx';

const ModalElement = ({
  isOpen,
  closeModal,
  continueFunction,
  children,
  cancelButton = false,
  continueButton = false,
  continueBtnMessage = 'Sí, continuar',
  cancelBtnMessage = 'Cancelar y volver',
  title,
  subtitle,
  small = false
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-dark bg-opacity-50 z-50"
      aria-hidden={!isOpen}
    >
      {/* Contenedor del modal */}
      <div
        className={`relative ${
          small
            ? 'w-[35%]'
            : 'w-[95%] max-w-lg md:max-w-xl lg:max-w-2xl min-w-[90%] sm:min-w-[75%] md:min-w-[50%] '
        }  
					py-6 px-4 sm:px-8 bg-white rounded-lg shadow-md dark:bg-dark`}
      >
        {/* Título y subtítulo */}
        <div>
          <h1 className="font-semibold mb-2 text-lg sm:text-xl lg:text-2xl">{title}</h1>
          <p className="tracking-wider text-sm sm:text-base lg:text-lg">{subtitle}</p>
        </div>

        {/* Contenido dinámico */}
        <div className="mt-4">{children}</div>

        {/* Botones */}
        <div className="flex justify-end pt-6 gap-2">
          {cancelButton && (
            <ButtonElement text={cancelBtnMessage} variant="ghost" size="s" onClick={closeModal} />
          )}
          {continueButton && (
            <ButtonElement text={continueBtnMessage} size="s" onClick={continueFunction} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalElement;
