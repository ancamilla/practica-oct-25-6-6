import React from 'react';

const FooterPageComponent = () => {
  return (
    <div className="w-screen py-[4rem] bg-[#000000] flex justify-between mt-[4rem]">
      <div className="w-full flex-col justify-center md:flex-row flex md:justify-between md:items-center container mx-auto">
        <div className="w-full flex md:justify-start justify-center">
          <img
            className="w-[40%] md:w-[35%] lg:w-[25%]"
            src={'/assets/images/landing/logo-white.png'}
            alt="user photo"
          />
        </div>
        <div className="flex flex-col mt-12 md:mt-0 items-center md:items-end text-white text-xs">
          <p className="whitespace-nowrap">Un proyecto apoyado por </p>
          <img
            className="w-[40%] md:w-[45%] mb-3"
            src={'/assets/images/landing/corfo-blanco.png'}
            alt="user photo"
          />
          <p className="whitespace-nowrap">
            Todo los derechos reservados para CreatiMatch Spa - 2025
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterPageComponent;