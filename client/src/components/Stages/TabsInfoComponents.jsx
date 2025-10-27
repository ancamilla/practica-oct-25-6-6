import React from 'react';
import ModalElement from '../Elements/ModalElement.jsx';
import { useState } from 'react';
import { MdEmail, MdLocalPhone } from 'react-icons/md';
import ServiceSectionDivider from '../Client/NewRequeriment/ServiceSectionDivider.jsx';

const TabsInfoComponents = ({ artistData, clientData, matchData, clientImage, artistImage }) => {
  const [artistDataModal, setartistDataModal] = useState(false);
  const [clientDataModal, setclientDataModal] = useState(false);
  const [matchDataModal, setmatchDataModal] = useState(false);

  return (
    <div className="flex w-full justify-between gap-2">
      <div
        className="bg-white w-full rounded-md shadow-md p-4"
        onClick={() => setclientDataModal(true)}
      >
        <p className="text-center font-bold cursor-pointer">Información del Mandante</p>
        {/* name, lastName, rut, email, phone */}
      </div>
      <div
        className="bg-white w-full rounded-md shadow-md p-4"
        onClick={() => setmatchDataModal(true)}
      >
        <p className="text-center font-bold cursor-pointer">Información del Match</p>
        {/* requirementName, Description, Budget, phonecontact email contact, adress, regionName, budget */}
      </div>
      <div
        className="bg-white w-full rounded-md shadow-md p-4"
        onClick={() => setartistDataModal(true)}
      >
        <p className="text-center font-bold cursor-pointer">Información del Artista </p>
        {/* name, lastName, rut, email, phone */}
      </div>
      <ModalElement
        isOpen={clientDataModal}
        closeModal={() => setclientDataModal(false)}
        cancelButton
        cancelBtnMessage="Cerrar"
        small
      >
        <div>
          <div className="w-full flex my-4 justify-center">
            {/* <img
              className="w-14 h-14 rounded-full bg-transparent"
              src={clientImage}
              alt="user photo"
            /> */}
          </div>

          <ServiceSectionDivider title={'Información del contacto'} />

          <div className="my-2">
            <p className="text-xs font-bold opacity-40">Nombre de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>
                {clientData?.name} {clientData?.lastName}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold opacity-40">Correo de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>{clientData?.email}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold opacity-40">Teléfono de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>+56 {clientData?.phone}</p>
            </div>
          </div>
        </div>
      </ModalElement>
      <ModalElement
        isOpen={matchDataModal}
        closeModal={() => setmatchDataModal(false)}
        cancelButton
        cancelBtnMessage="Cerrar"
        small
      >
        <div>
          <h4 className="text-center text-xl my-8 font-bold">{matchData?.name}</h4>
          <ServiceSectionDivider title={'Información del requerimiento'} />

          <div className="my-2">
            <p className="text-xs font-bold opacity-40">Descripcion:</p>
            <p>{matchData?.description}</p>
          </div>
          <div className="mb-2">
            <p className="text-xs font-bold opacity-40">Servicio:</p>
            <p>{matchData?.serviceName}</p>
          </div>
          <div className="mb-2">
            <p className="text-xs font-bold opacity-40">Presupuesto:</p>
            <p>$ {matchData?.budget.toLocaleString('es')} CLP</p>
          </div>
          <div className="mb-4">
            <p className="text-xs font-bold opacity-40">Dirección:</p>
            <p>
              {matchData?.regionName}, {matchData?.communeName}, {matchData?.address}
            </p>
          </div>

          <ServiceSectionDivider title={'Información de contacto'} />

          <div className="my-2">
            <p className="text-xs font-bold opacity-40">Nombre de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>{matchData?.nameContact}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold opacity-40">Correo de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>{matchData?.emailContact}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold opacity-40">Teléfono de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>+56 {matchData?.phoneContact}</p>
            </div>
          </div>
        </div>
      </ModalElement>
      <ModalElement
        isOpen={artistDataModal}
        closeModal={() => setartistDataModal(false)}
        cancelButton
        cancelBtnMessage="Cerrar"
        small
      >
        <div>
          <div className="w-full flex my-4 justify-center">
            {/* <img
              className="w-14 h-14 rounded-full bg-transparent"
              src={artistImage}
              alt="user photo"
            /> */}
          </div>

          <ServiceSectionDivider title={'Información del contacto'} />

          <div className="my-2">
            <p className="text-xs font-bold opacity-40">Nombre de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>
                {artistData?.name} {artistData?.lastName}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold opacity-40">Correo de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>{artistData?.email}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold opacity-40">Teléfono de contacto:</p>
            <div className="mb-2 flex gap-2 items-center">
              <p>+56 {artistData?.phone}</p>
            </div>
          </div>
        </div>
      </ModalElement>
    </div>
  );
};

export default TabsInfoComponents;
