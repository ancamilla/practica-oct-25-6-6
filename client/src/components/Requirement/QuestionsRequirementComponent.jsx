import { useEffect, useState } from 'react';
import { useUser } from '../../context/userContext.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/es';

dayjs.extend(relativeTime);
dayjs.locale('es');

/* eslint-disable react/prop-types */
const QuestionsRequirementComponent = ({ questions = [], requirementId, reloadQuestions }) => {
  const { user } = useUser();

  const [userNewQuestion, setUserNewQuestion] = useState({
    content: '',
    profileId: null,
    requirementId: requirementId,
    private: false
  });

  const [editingAnswer, setEditingAnswer] = useState(null); // Estado para identificar la respuesta en edición
  const [editedContent, setEditedContent] = useState(''); // Contenido de la respuesta en edición

  const [answers, setAnswers] = useState({});
  const [error, setError] = useState(false);

  useEffect(() => {
    if (user) {
      fetchProfileId();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProfileId = async () => {
    try {
      const { error, data } = await axiosResponse({
        url: `/profiles/check-user/${user.uid}`,
        method: 'get'
      });
      if (!error) {
        setUserNewQuestion((prev) => ({ ...prev, profileId: data.id }));
      }
    } catch (error) {
      console.error('Error al obtener el profileId:', error);
    }
  };

  const createNewQuestion = async () => {
    setError(false);
    if (!userNewQuestion.content.trim()) {
      setError(true);
      return;
    }

    try {
      const { error } = await axiosResponse({
        url: '/requirements/create-question',
        method: 'post',
        body: userNewQuestion
      });
      if (!error) {
        setUserNewQuestion((prev) => ({ ...prev, content: '' }));
        reloadQuestions();
      }
    } catch (error) {
      console.error('Error al crear la pregunta:', error);
    }
  };

  const createNewAnswer = async (questionId) => {
    const answerContent = answers[questionId];

    if (!answerContent?.trim()) {
      setError(true);
      return;
    }

    try {
      const { error } = await axiosResponse({
        url: '/requirements/create-answer',
        method: 'post',
        body: {
          content: answerContent,
          profileId: userNewQuestion.profileId,
          questionId
        }
      });
      if (!error) {
        setAnswers((prev) => ({ ...prev, [questionId]: '' }));
        reloadQuestions();
      }
    } catch (error) {
      console.error('Error al crear la respuesta:', error);
    }
  };

  const updateAnswer = async (answerId) => {
    if (!editedContent.trim()) {
      setError(true);
      return;
    }

    try {
      const { error } = await axiosResponse({
        url: `/requirements/update-answer/${answerId}`,
        method: 'put',
        body: { content: editedContent }
      });
      if (!error) {
        setEditingAnswer(null);
        reloadQuestions();
      }
    } catch (error) {
      console.error('Error al actualizar la respuesta:', error);
    }
  };

  const handleEditClick = (answer) => {
    setEditingAnswer(answer.id);
    setEditedContent(answer.content);
  };

  const handleCancelEdit = () => {
    setEditingAnswer(null);
    setEditedContent('');
  };

  const handleAnswerContentOnChange = (questionId, event) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: event.target.value
    }));
  };

  return (
    <div>
      {user && user?.roleId === 3 && (
        <div className="w-full flex my-4 py-8">
          <input
            type="text"
            className={`w-full text-xl p-4 rounded-s-lg outline-none focus:ring-0 border-2 ${
              error ? 'border-danger' : 'border-aquaMarine'
            } focus:border-aquaMarine`}
            placeholder="Haz tu pregunta"
            value={userNewQuestion.content}
            onChange={(e) => setUserNewQuestion((prev) => ({ ...prev, content: e.target.value }))}
          />
          <button
            className="border bg-aquaMarine border-aquaMarine text-white p-2 rounded-e-lg whitespace-nowrap outline-none"
            onClick={createNewQuestion}
          >
            Enviar pregunta
          </button>
        </div>
      )}

      {questions.map((question) => (
        <div key={question.id} className="flex flex-col mb-4 shadow-md rounded-lg p-4 bg-white">
          <div className="flex justify-between w-full">
            <div className="break-words text-xl font-semibold">{question.content}</div>
            <p className="text-dark text-right whitespace-nowrap">
              Creado {dayjs(question.createdAt).fromNow()}
            </p>
          </div>
          <div className="my-2">
            {question.answers.map((answer) =>
              editingAnswer === answer.id ? (
                <div key={answer.id} className="flex gap-2">
                  <input
                    type="text"
                    className="w-full text-md outline-none focus:ring-0 border-transparent border-b-primary transition-all focus:border-primary"
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                  />
                  <button className="text-magenta" onClick={() => updateAnswer(answer.id)}>
                    Guardar
                  </button>
                  <button className="text-aquaMarine" onClick={handleCancelEdit}>
                    Cancelar
                  </button>
                </div>
              ) : (
                <div key={answer.id}>
                  <div className="flex justify-between">
                    <div className="flex">
                      {question?.answers.length > 0 && (
                        <div className="w-[2px] bg-secondary mx-2 opacity-50" />
                      )}
                      <span>{answer.content}</span>
                    </div>
                    {user?.roleId === 2 && (
                      <button className="text-magenta" onClick={() => handleEditClick(answer)}>
                        Editar
                      </button>
                    )}
                  </div>
                </div>
              )
            )}
          </div>

          {user?.roleId === 2 && !question.answers.length && (
            <div className="w-full flex gap-2">
              <input
                type="text"
                className="w-full text-md outline-none focus:ring-0 border-transparent border-b-magenta transition-all focus:border-magenta"
                placeholder="Responder"
                value={answers[question.id] || ''}
                onChange={(e) => handleAnswerContentOnChange(question.id, e)}
              />
              <button
                className="bg-white text-magenta p-2 whitespace-nowrap outline-none"
                onClick={() => createNewAnswer(question.id)}
              >
                Enviar respuesta
              </button>
            </div>
          )}
        </div>
      ))}
      {!questions.length && (
        <div className="w-full text-center py-6 bg-white rounded-md shadow-lg">
          <span className="text-2xl italic text-medium">
            Aún no se han realizado preguntas para este requerimiento
          </span>
        </div>
      )}
    </div>
  );
};

export default QuestionsRequirementComponent;
