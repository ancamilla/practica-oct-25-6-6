import React, { useEffect, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import { useParams } from 'react-router-dom';
import { axiosResponse } from '../../helpers/responses.js';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';
import InitialComunicationComponent from '../../components/Stages/InitialComunicationComponent.jsx';
import CompliantReceiptComponent from '../../components/Stages/CompliantReceiptComponent.jsx';
import EndOfWorkComponent from '../../components/Stages/EndOfWorkComponent.jsx';
import StartOfWorkComponent from '../../components/Stages/StartOfWorkComponent.jsx';
import WorkProgressComponent from '../../components/Stages/WorkProgressComponent.jsx';
import TabsInfoComponents from '../../components/Stages/TabsInfoComponents.jsx';
import AdminLayout from '../../layouts/AdminLayout.jsx';

const AdminMatchView = () => {
  const [loading, setLoading] = useState(true);
  const [match, setMatch] = useState(null);
  const [step, setStep] = useState([]);
  const [readData, setReadData] = useState({ files: [], description: '', check: false });
  const [comments, setComments] = useState([]);
  const [readOnly, setReadOnly] = useState(false);
  const [activeStep, setActiveStep] = useState(null);
  const [lastStep, setLastStep] = useState(null);
  const [artistData, setArtistData] = useState(null);
  const [clientData, setClientData] = useState(null);
  const [profileImages, setProfileImages] = useState({});
  const { matchId, type } = useParams();

  const breadcrumbs =
    type == 1
      ? [
          {
            label: 'Dashboard',
            href: '/admin/dashboard'
          },
          {
            label: 'Gestión de Matches',
            href: '/admin/matches'
          },
          {
            label: 'Ver Match',
            href: ''
          }
        ]
      : [
          {
            label: 'Dashboard',
            href: '/admin/dashboard'
          },
          {
            label: 'Transacciones',
            href: '/admin/transaction/records'
          },
          {
            label: 'Ver Match',
            href: ''
          }
        ];

  useEffect(() => {
    fetchTransaction();
  }, []);

  const ChangeToStep2 = async () => {
    const { error } = await axiosResponse({
      url: `/match/create-second-status/${matchId}`,
      method: 'post'
    });
    if (!error) {
      fetchTransaction();
    } else {
      console.log('error');
    }
  };
  const ChangeToStep3 = async (files, description) => {
    const body = { files, description };

    const { error } = await axiosResponse({
      url: `/match/create-third-status/${matchId}`,
      method: 'post',
      body
    });
    if (!error) {
      fetchTransaction();
    } else {
      console.log('error');
    }
  };
  const ChangeToStep4 = async (files, description) => {
    const body = { files, description };

    const { error } = await axiosResponse({
      url: `/match/create-fourth-status/${matchId}`,
      method: 'post',
      body
    });
    if (!error) {
      fetchTransaction();
    } else {
      console.log('error');
    }
  };

  const ChangeToStep5 = async (files, description) => {
    const body = { files, description };

    const { error } = await axiosResponse({
      url: `/match/create-fifth-status/${matchId}`,
      method: 'post',
      body
    });
    if (!error) {
      fetchTransaction();
    } else {
      console.log('error');
    }
  };
  const createComment = async (comment) => {
    let lastCommentNumber = 0;

    if (comments.length > 0) {
      // Obtener el orderComment más alto del arreglo de comments
      lastCommentNumber = Math.max(...comments.map((c) => c.orderComment));
    }
    const body = { comment, isClient: 0, lastCommentNumber };

    const { error } = await axiosResponse({
      url: `/match/create-match-comment/${matchId}`,
      method: 'post',
      body
    });
    if (!error) {
      fetchTransaction();
    } else {
      console.log('error');
    }
  };
  const handleActiveTab = (tab) => {
    setReadData({ files: [], description: '' });
    if (lastStep > tab) {
      setActiveStep(tab);
      setReadOnly(true);
      if (tab == 2 || tab == 3 || tab == 4) {
        const { files, description } = step.find((obj) => obj.matchStatusId === tab);
        setReadData({ files, description });
      }
    } else if (tab == 5) {
      const { receiveCheck } = step.find((obj) => obj.matchStatusId === tab);
      setActiveStep(tab);
      setReadData({ check: receiveCheck ?? false });
    } else if (lastStep == tab) {
      setActiveStep(tab);
      setReadOnly(false);
    }
  };
  const fetchTransaction = async () => {
    try {
      setLoading(true);

      const { error, data } = await axiosResponse({
        url: `/match/match-full/${matchId}`
      });

      if (!error) {
        setMatch(data.matchInfo);
        setStep(data.matchstatusDates);
        setComments(data.matchConversations);
        setArtistData(data.artistInfo);
        setClientData(data.clientInfo);
        const foundObject = data.matchStatus.find((obj) => obj.enableStatus === true);
        setActiveStep(foundObject.matchStatusId);
        setLastStep(foundObject.matchStatusId);
        setProfileImages(data.ProfileImages);
      }
    } catch (error) {
      console.error('Error al obtener características:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <BreadcrumbElement items={breadcrumbs} />
      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Etapas del Match
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Encuentra aquí toda la información y comunicación relacionada al requeriemiento.
            </p>
          </div>
        </div>
      </div>

      <TabsInfoComponents
        artistData={artistData}
        clientData={clientData}
        matchData={match}
        clientImage={profileImages?.client}
        artistImage={profileImages?.artist}
      />

      <div className="flex items-center w-full gap-4 justify-center  my-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleActiveTab(1)}>
          <div className="bg-aquaMarine text-white rounded-full w-6 h-6 flex justify-center items-center pt-[2px] shadow-md">
            1
          </div>
          <p className={` ${activeStep == 1 && 'font-bold'} text-l uppercase`}>
            Comunicación inicial
          </p>
        </div>

        <MdKeyboardDoubleArrowRight size={30} className={`${lastStep > 1 ? '' : 'opacity-30'}`} />

        <div
          className={`flex items-center gap-2 cursor-pointer ${lastStep > 1 ? '' : 'opacity-30'}`}
          onClick={() => handleActiveTab(2)}
        >
          <div
            className={`${lastStep > 1 ? 'bg-aquaMarine' : 'bg-gray'} text-white ${
              activeStep == 2 && 'font-bold'
            } rounded-full w-6 h-6 flex justify-center pt-[2px] items-center border`}
          >
            2
          </div>
          <p className={` ${activeStep == 2 && 'font-bold'} text-l uppercase`}>Inicio de obra</p>
        </div>

        <MdKeyboardDoubleArrowRight size={30} className={`${lastStep > 2 ? '' : 'opacity-30'}`} />

        <div
          className={`flex items-center gap-2 cursor-pointer ${lastStep > 2 ? '' : 'opacity-30'}`}
          onClick={() => handleActiveTab(3)}
        >
          <div
            className={`${lastStep > 2 ? 'bg-aquaMarine' : 'bg-gray'} text-white rounded-full ${
              activeStep == 3 && 'font-bold'
            } w-6 h-6 flex justify-center pt-[2px] items-center border`}
          >
            3
          </div>
          <p className={` ${activeStep == 3 && 'font-bold'} text-l uppercase`}>Avance de obra</p>
        </div>

        <MdKeyboardDoubleArrowRight size={30} className={`${lastStep > 3 ? '' : 'opacity-30'}`} />
        <div
          className={`flex items-center gap-2 cursor-pointer ${lastStep > 3 ? '' : 'opacity-30'}`}
          onClick={() => handleActiveTab(4)}
        >
          <div
            className={`${lastStep > 3 ? 'bg-aquaMarine' : 'bg-gray'} text-white rounded-full ${
              activeStep == 4 && 'font-bold'
            } w-6 h-6 flex justify-center pt-[2px] items-center border`}
          >
            4
          </div>
          <p className={` ${activeStep == 4 && 'font-bold'} text-l uppercase`}>Término de obra</p>
        </div>

        <MdKeyboardDoubleArrowRight size={30} className={`${lastStep > 4 ? '' : 'opacity-30'}`} />
        <div
          className={`flex items-center gap-2 cursor-pointer ${lastStep > 4 ? '' : 'opacity-30'}`}
          onClick={() => handleActiveTab(5)}
        >
          <div
            className={`${lastStep > 4 ? 'bg-aquaMarine' : 'bg-gray'} text-white rounded-full ${
              (activeStep == 5 || activeStep == 6) && 'font-bold'
            } w-6 h-6 flex justify-center pt-[2px] items-center border`}
          >
            5
          </div>
          <p className={` ${activeStep == 5 && 'font-bold'} text-l uppercase`}>Recibo conforme</p>
        </div>
      </div>

      {activeStep == 1 && (
        <InitialComunicationComponent
          step={step}
          onChangeStep={ChangeToStep2}
          sendComment={createComment}
          matchComments={comments}
          isClient={false}
          readOnly={true}
          clientImage={profileImages?.client}
          artistImage={profileImages?.artist}
        />
      )}
      {activeStep == 2 && (
        <StartOfWorkComponent
          step={step}
          onChangeStep={ChangeToStep3}
          isClient={false}
          readOnly={true}
          readData={readData}
        />
      )}
      {activeStep == 3 && (
        <WorkProgressComponent
          step={step}
          onChangeStep={ChangeToStep4}
          isClient={false}
          readOnly={true}
          readData={readData}
        />
      )}
      {activeStep == 4 && (
        <EndOfWorkComponent
          step={step}
          onChangeStep={ChangeToStep5}
          isClient={false}
          readOnly={true}
          readData={readData}
        />
      )}
      {(activeStep == 5 || activeStep == 6) && (
        <CompliantReceiptComponent
          step={step}
          isClient={false}
          readOnly={true}
          readData={readData}
          closed={match.closed}
        />
      )}
    </AdminLayout>
  );
};

export default AdminMatchView;
