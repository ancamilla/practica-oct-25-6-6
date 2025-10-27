/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { FaFilePdf } from 'react-icons/fa6';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FileUploadComponent = ({
  multiple = false,
  allowedFileTypes = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'],
  onChange,
  error = false,
  label = 'Carga imágenes de referencia del requerimiento',
  errorMessage = 'Carga al menos un archivo',
  required = false,
  readedFiles = null
}) => {
  const [files, setFiles] = useState([]); // Almacenar los archivos seleccionados en base64

  useEffect(() => {
    setFiles(readedFiles);
  }, [readedFiles]);

  // Manejar selección de archivos desde el input
  const handleFileChange = async (event) => {
    const selectedFiles = event.target.files;
    await processFiles(selectedFiles);
    event.target.value = '';
  };

  const handleDrop = async (event) => {
    try {
      event.preventDefault();
      event.stopPropagation();
      const draggedFiles = event.dataTransfer.files;
      await processFiles(draggedFiles);
    } catch (error) {
      console.log('Error', error);
    }
  };
  const processFiles = async (fileList) => {
    if (!fileList || fileList.length === 0) return;

    const validFiles = [];
    const invalidFiles = [];

    Array.from(fileList).forEach((file) => {
      if (allowedFileTypes.includes(file.type)) {
        // Evitar agregar archivos duplicados
        const isDuplicate = files.some(
          (existingFile) => existingFile.name === file.name && existingFile.size === file.size
        );
        if (!isDuplicate) {
          validFiles.push(file);
        }
      } else {
        invalidFiles.push(file.name);
      }
    });

    if (invalidFiles.length > 0) {
      toast.error(`Archivo(s) no permitido(s): ${invalidFiles.join(', ')}`, {
        position: 'bottom-right'
      });
    }

    if (validFiles.length > 0) {
      const base64Files = await Promise.all(validFiles.map((file) => convertFileToBase64(file)));

      const updatedFiles = multiple ? [...files, ...base64Files] : base64Files;
      setFiles(updatedFiles);

      onChange && onChange(updatedFiles);
    }
  };

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () =>
        resolve({
          data: reader.result,
          name: file.name,
          size: file.size,
          format: file.type
        });
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    onChange && onChange(updatedFiles);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="flex flex-col w-full">
        <label
          htmlFor={name}
          className="flex text-sm items-center font-medium text-dark dark:text-white"
        >
          <span className="flex items-center gap-1 mb-1">
            {label}
            {required && <span className="text-danger">*</span>}
          </span>
          {error && errorMessage && (
            <p className="ml-2 text-xs font-semibold text-danger dark:text-danger top-full">
              {errorMessage}
            </p>
          )}
        </label>

        <div
          className={`flex flex-col items-center justify-center w-full h-32 border-2 ${
            error ? 'border-dangerDark' : 'border-medium'
          } border-dashed rounded-lg bg-extraLight hover:bg-light`}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <label
            htmlFor={`dropzone-file-${label.replace(/\s+/g, '-')}`}
            className="flex flex-col items-center justify-center w-full h-full cursor-pointer"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-8 h-8 mb-4 text-dark"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p className="mb-2 text-sm text-dark">
                <span className="font-semibold">Click para subir</span> o arrastra y suelta
              </p>
              <p className="text-xs text-medium ">
                {allowedFileTypes.map((type) => type.split('/').pop().toUpperCase()).join(', ')}{' '}
                (MAX. 800x400px)
              </p>
            </div>
          </label>
          <input
            id={`dropzone-file-${label.replace(/\s+/g, '-')}`}
            type="file"
            className="hidden"
            accept={allowedFileTypes.join(',')}
            multiple={multiple}
            onChange={handleFileChange}
          />
        </div>
      </div>

      {files && files.length > 0 && (
        <div className="w-full px-4 py-2">
          <p className="mb-2 text-sm font-semibold text-gray-700">Archivos seleccionados:</p>
          <ul className="flex flex-col gap-1">
            {files.map((file, index) => (
              <li
                key={index}
                className="flex items-center justify-between px-2 py-1 bg-white rounded-md shadow-lg"
              >
                <div className="flex items-center gap-1">
                  {file.format === 'application/pdf' ? (
                    <FaFilePdf size={30} />
                  ) : (
                    <img
                      src={file.data}
                      alt={`Preview ${file.name}`}
                      className="w-10 h-10 rounded-md"
                    />
                  )}

                  <p className="text-sm text-gray-700">{file.name}</p>
                </div>
                <button
                  onClick={() => handleRemoveFile(index)}
                  className="px-2 py-1 text-xs text-white bg-red-500 rounded hover:bg-red-600"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* <ToastContainer /> */}
    </div>
  );
};

export default FileUploadComponent;
