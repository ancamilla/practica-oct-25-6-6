import React, { useState, useRef, useEffect } from 'react';
import ModalElement from '../Elements/ModalElement.jsx';
import ButtonElement from '../Elements/ButtonElement.jsx';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const InitialComunicationComponent = ({
  step,
  onChangeStep,
  sendComment,
  matchComments = [],
  isClient = true,
  readOnly,
  clientImage,
  artistImage
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [comments, setComments] = useState(matchComments);
  const [newComment, setNewComment] = useState('');
  const endOfCommentsRef = useRef(null); // Referencia al final de la lista de comentarios

  // Función para hacer scroll al final del chat
  const scrollToBottom = () => {
    endOfCommentsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Hacer scroll al final cada vez que se agregue un nuevo comentario
  useEffect(() => {
    scrollToBottom();
  }, [comments]);

  const handleSendNewComment = async () => {
    if (!newComment.trim()) return;
    try {
      const newCommentObj = {
        id: comments.length + 1, // Generar temporalmente un ID local
        comment: newComment,
        matchId: 22,
        isClient: isClient ? 1 : 0, // Asumiendo que el comentario nuevo siempre es del cliente
        orderComment: comments.length + 1,
        createdAt: new Date().toISOString()
      };
      setComments([...comments, newCommentObj]);
      setNewComment('');
      await sendComment(newComment); // Llama la función del padre
    } catch (error) {
      console.error('Error al enviar el comentario:', error);
    }
  };

  const handleChangeStep = async () => {
    try {
      await onChangeStep();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error al cambiar el paso:', error);
    }
  };

  return (
    <div>
      <div className="w-full bg-white py-4 px-8 rounded-md shadow-md">
        <div>
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold mt-2 mb-4">Comunicación Inicial</h3>
            {step?.length > 0 && (
              <span className="opacity-50 text-xs">
                Inicio {dayjs(step[0].createdAt).locale('es').format('D [de] MMMM [de] YYYY')}
              </span>
            )}
          </div>
          {!isClient ? (
            <h4 className="text-sm opacity-80 mb-4">
              Utiliza esta sección para coordinar directamente con el cliente todos los detalles
              previos al inicio de la obra. Una vez completada esta etapa de coordinación, deberás
              marcar su cierre, permitiendo avanzar a la siguiente fase: el inicio de la obra.
            </h4>
          ) : (
            <h4 className="text-sm opacity-80 mb-4">
              Utiliza esta sección para coordinar directamente con el artista todos los detalles
              previos al inicio de la obra. Una vez completada esta etapa de coordinación, el
              artista marcará su cierre, permitiendo avanzar a la siguiente fase: el inicio de la
              obra.
            </h4>
          )}

          <div className="h-[33vh] bg-extraLight rounded-md border border-light w-full gap-4 flex flex-col overflow-y-auto p-4">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className={`flex ${
                  comment.isClient === 1 ? 'justify-end' : 'justify-start'
                } gap-4 w-full`}
              >
                {comment.isClient === 0 &&
                  (artistImage ? (
                    <img
                      className="w-10 h-10 rounded-full bg-transparent"
                      src={artistImage}
                      alt="user photo"
                    />
                  ) : (
                    <img
                      className="w-10 h-10 rounded-full bg-transparent"
                      src={'/assets/images/ProfileImages.svg'}
                      alt="user photo"
                    />
                  ))}
                <div className="flex flex-col bg-white rounded-md shadow-md p-2 w-full max-w-[80%]">
                  <p className="text-left text-sm">{comment.comment}</p>
                  <p className="text-right text-xs text-gray-400 mt-2">
                    {new Date(comment.createdAt).toLocaleString()}
                  </p>
                </div>
                {comment.isClient === 1 &&
                  (clientImage ? (
                    <img
                      className="w-10 h-10 rounded-full bg-transparent"
                      src={clientImage}
                      alt="user photo"
                    />
                  ) : (
                    <img
                      className="w-10 h-10 rounded-full bg-transparent"
                      src={'/assets/images/ProfileImages.svg'}
                      alt="user photo"
                    />
                  ))}
              </div>
            ))}
            {/* Elemento vacío para hacer scroll al final */}
            <div ref={endOfCommentsRef}></div>
          </div>
        </div>
        {!readOnly && (
          <div className="w-full flex mt-2">
            <input
              type="text"
              className="w-full p-2 rounded-s-lg outline-none focus:ring-0 border-2 border-aquaMarine focus:border-aquaMarine"
              placeholder="Haz tu pregunta"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button
              className="border bg-aquaMarine border-aquaMarine text-white p-2 px-4 rounded-e-lg whitespace-nowrap outline-none"
              onClick={handleSendNewComment}
            >
              Enviar
            </button>
          </div>
        )}
      </div>
      {isClient == false && readOnly == false && (
        <div className="w-full justify-end flex mt-4">
          <ButtonElement
            size="m"
            text="Cerrar etapa"
            variant="magenta"
            onClick={() => setIsModalOpen(true)}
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
        subtitle="Estas por cerrar una etapa. Si confirmas el cierre, la etapa no se podrá volver a modificar."
      />
    </div>
  );
};

export default InitialComunicationComponent;
