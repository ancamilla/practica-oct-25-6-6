import React, { useState } from 'react';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';
import CheckboxElement from '../Elements/CheckboxElement.jsx';
import ButtonElement from '../Elements/ButtonElement.jsx';
import ModalElement from '../Elements/ModalElement.jsx';
import AnimatedIconSvgComponent from '../svg/AnimatedIconSvgComponent.jsx';
import { useNavigate } from 'react-router-dom';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const CompliantReceiptComponent = ({
  step,
  onChangeStep,
  isClient = true,
  readOnly,
  readData,
  closed
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [check, setChecked] = useState(readData?.check ?? false);
  const navigate = useNavigate();
  const handleChangeStep = async () => {
    try {
      await onChangeStep(); // Llama la función del padre
      setIsModalOpen(false); // Cierra el modal después de cambiar el paso
    } catch (error) {
      console.error('Error al cambiar el paso:', error);
    }
  };

  return (
    <div>
      <div className="w-full bg-white py-4 px-8 rounded-md shadow-md">
        <div>
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold mt-2">Recibo Conforme</h3>
            {step.length > 0 && (
              <span className="opacity-50 text-xs">
                Inicio {dayjs(step[0].createdAt).locale('es').format('D [de] MMMM [de] YYYY')}
              </span>
            )}
          </div>
          {!isClient ? (
            <h4 className="text-sm opacity-80 mb-4">
              En esta etapa, el mandante deberá registrar el recibo conforme de la obra. Una vez
              hecho esto, el servicio se dará por finalizado y comenzará la gestión para liberar el
              pago correspondiente.
            </h4>
          ) : (
            <h4 className="text-sm opacity-80 mb-4">
              Confirma aquí la recpeción conforme de la obra. Luego, haz clic en 'cerrar etapa',
              para dar por finalizado el servicio. Este cierre es importante, ya que permitirá
              iniciar la gestión del pago hacia el artista.
            </h4>
          )}

          {closed == false && isClient && (
            <div className="flex w-full justify-center items-center my-10">
              <CheckboxElement
                checkedData={check} // Ahora el estado se controla correctamente
                handleCheckboxChange={() => setChecked((prev) => !prev)} // Usa una función para evitar problemas con el estado anterior
                label="Acepto el recibo conforme del requerimiento"
                large={true}
              />
            </div>
          )}
          {closed == true && (
            <div className="flex w-full justify-center items-center my-10">
              {isClient ? (
                <div className="flex flex-col justify-between items-center gap-4">
                  <div>
                    <AnimatedIconSvgComponent icon="firework" loop />
                  </div>
                  <strong className="text-2xl">¡Felicitaciones!</strong>
                  <p className="text-xl">
                    Has confirmado el recibo conforme de la obra. Con esto, se da por finalizado el
                    servicio.
                  </p>
                  <ButtonElement
                    text="Volver a mis matches"
                    size="s"
                    onClick={() => navigate('/own-matches')}
                  />
                </div>
              ) : (
                <div className="flex flex-col justify-between items-center gap-4">
                  <div>
                    <AnimatedIconSvgComponent icon="firework" loop />
                  </div>
                  <strong className="text-2xl">¡Felicitaciones!</strong>
                  <p className="text-xl">
                    El mandante ha confirmado el recibo conforme de la obra. A partir de ahora,
                    iniciaremos la gestión para liberar el pago del servicio.
                  </p>
                  <ButtonElement
                    text="Volver a mis matches"
                    size="s"
                    onClick={() => navigate('/artist/my-matches')}
                  />
                </div>
              )}
            </div>
          )}
          {!isClient && closed == false && (
            <div className="flex w-full justify-center items-center my-10">
              <h3 className="font-bold italic opacity-55 text-xl">
                Esperando que el mandante acepte el recibo conforme del requerimiento.
              </h3>
            </div>
          )}
        </div>
      </div>

      {closed == false && isClient == true && readOnly == false && (
        <div className="w-full justify-end flex mt-4">
          <ButtonElement
            size="m"
            text="Cerrar etapa"
            variant="magenta"
            onClick={() => setIsModalOpen(true)}
            disabled={!check}
          />
        </div>
      )}

      <ModalElement
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        continueFunction={handleChangeStep}
        cancelButton
        continueButton
        title="Confirmar recibo conforme"
        subtitle="Estás a punto de confirmar el recibo conforme de la obra. Una vez confirmado, se dará por finalizado el servicio y comenzará la gestión del pago hacia el artista."
      />
    </div>
  );
};

export default CompliantReceiptComponent;
