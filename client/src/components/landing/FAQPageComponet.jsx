import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';

const faqData = [
  {
    question: '¿Qué es CreatiMatch y cómo funciona?',
    answer:
      'CreatiMatch es una plataforma que conecta artistas con clientes que buscan soluciones creativas. A través de nuestra red, los clientes pueden publicar requerimientos artísticos y encontrar al profesional ideal para su proyecto.'
  },
  {
    question: '¿Quiénes pueden usar CreatiMatch?',
    answer:
      'Nuestra plataforma está dirigida tanto a artistas y creativos que buscan oportunidades laborales como a clientes que requieren servicios artísticos y culturales para sus proyectos.'
  },
  {
    question: '¿Cómo puedo registrarme en CreatiMatch?',
    answer:
      'Puedes registrarte creando una cuenta en nuestra web. Solo necesitas proporcionar tu información básica, completar tu perfil y empezar a conectar con clientes o artistas según tu rol.'
  },
  {
    question: '¿Cómo pueden los clientes encontrar artistas en CreatiMatch?',
    answer:
      'Los clientes pueden publicar sus requerimientos artísticos en la plataforma, especificando el tipo de proyecto, estilo y necesidades. Luego, podrán recibir propuestas de artistas interesados y elegir al mejor candidato.'
  },
  {
    question: '¿Cómo publico un requerimiento de trabajo en la plataforma?',
    answer:
      "Para publicar una oferta, accede a la sección 'Requerimientos', haz clic en 'Crear Nuevo requerimiento', completa los detalles requeridos y publícala para que otros usuarios puedan postularse."
  },

  {
    question: '¿Es posible editar mi perfil después de registrarme?',
    answer:
      "Sí, puedes modificar tu perfil en cualquier momento accediendo a la sección 'Mi Perfil' y editando la información necesaria."
  }
];
//  {
//     question: '6. ¿Cómo puedo recuperar mi contraseña?',
//     answer:
//       "Si olvidaste tu contraseña, haz clic en '¿Olvidaste tu contraseña?' en la pantalla de inicio de sesión. Luego, sigue las instrucciones enviadas a tu correo electrónico para restablecerla."
//   },
// {
//     question: '8. ¿Puedo eliminar mi cuenta de CreatiMatch?',
//     answer:
//       "Sí, si deseas eliminar tu cuenta, dirígete a 'Configuración' > 'Cuenta' y selecciona la opción 'Eliminar cuenta'. Ten en cuenta que esta acción es irreversible."
//   }

const FAQPageComponent = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen w-[75w] px-[1rem] md:px-[6rem] ">
      <h2 className="text-center p-[1rem] md:p-0 mt-[6rem] md:mt-[6rem] mb-[6rem] text-2xl md:text-3xl">
        Preguntas <strong>Frecuentes</strong>
      </h2>
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div key={index} className="border-b border-light pb-2">
            <button
              className="w-full text-black text-left flex justify-between items-center p-4 text-lg font-bold hover:bg-gray-100 transition-all"
              onClick={() => toggleFAQ(index)}
            >
              {item.question}
              <span className="text-blue-500">
                {openIndex === index ? (
                  <MdOutlineKeyboardArrowUp size={24} />
                ) : (
                  <MdOutlineKeyboardArrowDown size={24} />
                )}
              </span>
            </button>
            <motion.div
              initial={{ maxHeight: 0, opacity: 0 }}
              animate={
                openIndex === index ? { maxHeight: 200, opacity: 1 } : { maxHeight: 0, opacity: 0 }
              }
              transition={{ duration: 0.5, ease: 'easeInOut' }} // Animación fluida en ambos sentidos
              className="overflow-hidden px-4 text-gray-600"
            >
              <p className="py-2 text-dark">{item.answer}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQPageComponent;
