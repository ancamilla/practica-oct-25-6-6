import React from 'react';
import AnimatedIconSvgComponent from '../../components/svg/AnimatedIconSvgComponent.jsx';

const SecondPageComponent = () => {
  return (
    <div className=" w-[75w] md:px-[8rem]">
      <h2 className="text-center p-[1rem] md:p-0 mt-[6rem] md:mt-[6rem] mb-[4rem] text-2xl md:text-3xl">
        Al registrarte en <strong>Creatimatch</strong> obtienes:
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-8">
        <div className="flex flex-col items-center text-center">
          <AnimatedIconSvgComponent large={true} icon="work" className="w-40" />

          <h5 className=" text-blue-500 text-xl font-bold mb-2">Oportunidades reales</h5>
          <p className="w-[80%] text-dark">
            Encuentra o publica proyectos artísticos de manera rápida y sencilla.{' '}
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <AnimatedIconSvgComponent large={true} icon="chat" />
          <h5 className=" text-blue-500 text-xl font-bold mb-2">Interacción Transparente</h5>
          <p className="w-[80%] text-dark">
            Comunícate de forma clara y sin barreras para alcanzar acuerdos que beneficien a ambas
            partes.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <AnimatedIconSvgComponent large={true} icon="review" />
          <h5 className=" text-blue-500 text-xl font-bold mb-2">Crecimiento Profesional </h5>
          <p className="w-[80%] text-dark">
            Amplía tu red, accede a más clientes y haz del arte tu fuente de ingresos sostenibles.
          </p>
        </div>
      </div>
      <h2 className=" md:whitespace-nowrap text-center flex gap-2 w-full justify-center p-[1rem] md:p-0  mt-[6rem] md:mt-[6rem] mb-[6rem] text-xl md:text-3xl">
        ¡Únete a Creatimatch y sé parte de la revolución artística!
      </h2>
    </div>
  );
};

export default SecondPageComponent;