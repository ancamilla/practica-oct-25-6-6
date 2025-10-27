import React, { useState } from 'react';
import InputElement from '../Elements/InputElement.jsx';
import FileUploadComponent from '../FileUploadComponent.jsx';
import ButtonElement from '../Elements/ButtonElement.jsx';
import ModalElement from '../Elements/ModalElement.jsx';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';
import CarouselComponent from '../CarouselComponent.jsx';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const StartOfWorkComponent = ({ step, onChangeStep, isClient, readOnly, readData, loading }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [files, setFiles] = useState([]);
  const [description, setDescription] = useState('');

  const handleOnChangeFiles = (newFiles) => {
    setFiles(newFiles);
  };

  const handleReqDescChange = (e) => {
    setDescription(e.target.value);
  };

  const handleChangeStep = async () => {
    try {
      await onChangeStep(files, description); // Llama la función del padre
      setIsModalOpen(false); // Cierra el modal después de cambiar el paso
    } catch (error) {
      console.error('Error al cambiar el paso:', error);
    }
  };

  return (
    <div>
      <div className="w-full bg-white py-4 px-8 rounded-md shadow-md flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <h3 className={`text-xl font-bold mt-2`}>Inicio de obra</h3>
          {step.length > 0 && (
            <span className="opacity-50 text-xs">
              Inicio {dayjs(step[0].createdAt).locale('es').format('D [de] MMMM [de] YYYY')}
            </span>
          )}
        </div>
        {!isClient ? (
          <h4 className="text-sm opacity-80 mb-4">
            Registra aquí la evidencia asociada al inicio del servicio. Luego, haz clic en 'Cerrar
            etapa' para confirmar que la obra ha sido iniciada.
          </h4>
        ) : (
          <h4 className="text-sm opacity-80 mb-4">
            En esta etapa, el artista registrará la evidencia asociada al inicio del servicio, y
            luego, cerrará la etapa, confirmando así que la obra ha sido iniciada.{' '}
          </h4>
        )}

        {!isClient && !readOnly ? (
          <>
            <InputElement
              label="observaciones sobre inicio de obra"
              type="textarea"
              cols="100"
              rows="10"
              required
              value={description}
              onChange={handleReqDescChange}
              errorMessage="Descripción requerido"
            />
            <FileUploadComponent
              label="Cargar imágenes referenciales"
              multiple={true}
              required
              onChange={handleOnChangeFiles}
              allowedFileTypes={['image/png', 'image/jpeg', 'image/jpg']}
              readedFiles={files}
            />
          </>
        ) : (
          <>
            <label className="flex text-sm items-center font-medium text-dark dark:text-white ">
              Descripción de la etapa
            </label>
            <input
              className="p-4 rounded mb-1 bg-light border-transparent cursor-not-allowed focus:ring-0  focus:border-transparent"
              value={readData.description}
              readOnly
            />

            <CarouselComponent
              images={readData.files}
              gridCol="col-span-2"
              dividerText="Imágenes de la etapa"
              transparentBg={true}
            />
          </>
        )}
      </div>

      {isClient == false && readOnly == false && (
        <div className="w-full justify-end flex mt-4">
          <ButtonElement
            size="m"
            text="Cerrar etapa"
            variant="magenta"
            onClick={() => setIsModalOpen(true)}
            disabled={description == '' || description == null || files.length == 0}
            loading={loading}
          />
        </div>
      )}

      <ModalElement
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        continueFunction={handleChangeStep}
        cancelButton
        continueButton
        title="Confirmar Cierre de Etapa"
        subtitle="Estás a punto de confirmar el inicio de la obra. Una vez confirmada, esta etapa no se podrá modificar."
      />
    </div>
  );
};

export default StartOfWorkComponent;
