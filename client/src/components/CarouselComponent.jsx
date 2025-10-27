/* eslint-disable react/prop-types */
import { useState } from 'react';
import ServiceSectionDivider from './Client/NewRequeriment/ServiceSectionDivider.jsx';

const CarouselComponent = ({
  images,
  gridCol = '',
  dividerText = 'Imágenes de referencia',
  transparentBg = false
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Maneja el click para abrir el modal
  const openModal = (index) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  // Maneja el click para cerrar el modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Navegación en el modal
  const navigateImages = (direction) => {
    setCurrentIndex((prevIndex) => {
      const newIndex =
        direction === 'prev'
          ? (prevIndex - 1 + images.length) % images.length
          : (prevIndex + 1) % images.length;
      return newIndex;
    });
  };

  // Detectar clic fuera de los elementos principales
  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      closeModal();
    }
  };

  return (
    <div
      className={`${gridCol}  flex flex-col items-center w-full  mx-auto ${
        transparentBg ? '' : 'bg-white shadow-lg'
      }  p-4  rounded-md`}
    >
      <ServiceSectionDivider title={dividerText} />

      {images.length > 0 ? (
        <>
          {/* Imagen principal */}
          <div
            className="w-full h-32 md:h-64 relative flex items-center justify-center overflow-hidden mt-2 bg-gray-100 cursor-pointer"
            onClick={() => openModal(0)} // Agregado: abre el modal con la primera imagen
          >
            <img
              src={images[0]?.data}
              alt={images[0]?.name || 'Slide 0'}
              className="max-w-full max-h-full"
            />
          </div>
          {/* Miniaturas */}
          <div className="flex mt-4 space-x-2">
            {images.slice(0, 4).map((image, index) => (
              <button
                key={image.id || index}
                onClick={() => openModal(index)}
                className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 border-2 rounded-lg overflow-hidden"
              >
                <img
                  src={image.data}
                  alt={image.name || `Thumbnail ${index}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
            {images.length > 4 && (
              <div
                onClick={() => openModal(4)}
                className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 border-2 rounded-lg flex items-center justify-center bg-gray-200 cursor-pointer"
              >
                +{images.length - 4}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="w-full h-full flex justify-center items-center">
          <span className="italic text-medium text-2xl mt-1">Sin imágenes cargadas</span>
        </div>
      )}

      {/* Modal para la imagen en grande */}
      {isModalOpen && (
        <div
          className="modal-backdrop fixed inset-0 bg-black bg-opacity-75 flex flex-col items-center justify-center z-50"
          onClick={handleBackdropClick}
        >
          {/* Imagen principal en el modal */}
          <div className="relative bg-light" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[currentIndex]?.data}
              alt={images[currentIndex]?.name || `Image ${currentIndex}`}
              className="max-w-[90vw] max-h-[80vh]"
            />
            <div className="bg-aquaMarine w-6 h-6 absolute top-1 right-1 flex justify-center items-center rounded-full">
              <button onClick={closeModal} className="text-light text-sm">
                ✖
              </button>
            </div>
          </div>

          {/* Miniaturas con scroll horizontal */}
          <div className="flex mt-4 space-x-2 overflow-x-scroll px-4 max-w-[80%]">
            {images.map((image, index) => (
              <button
                key={image.id || index}
                onClick={() => setCurrentIndex(index)}
                className={`w-20 h-20 md:w-24 md:h-24 flex-shrink-0 border-4 rounded-lg overflow-hidden ${
                  currentIndex === index ? 'border-secondary' : 'border-transparent'
                }`}
              >
                <div className="bg-white">
                  <img
                    src={image.data}
                    alt={image.name || `Thumbnail ${index}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Flechas de navegación */}
          <button
            onClick={() => navigateImages('prev')}
            className="absolute flex justify-center items-center left-4 transform w-10 h-10 text-white text-2xl bg-secondary rounded-full"
          >
            ◀
          </button>
          <button
            onClick={() => navigateImages('next')}
            className="absolute flex justify-center items-center right-4 transform w-10 h-10 text-white text-2xl bg-secondary rounded-full"
          >
            ▶
          </button>
        </div>
      )}
    </div>
  );
};

export default CarouselComponent;
