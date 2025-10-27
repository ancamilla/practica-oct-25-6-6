/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { axiosResponse } from '../../helpers/responses.js';
import MainLayout from '../../layouts/MainLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import { useUser } from '../../context/userContext.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import InfoRequirementComponent from '../../components/Requirement/InfoRequirementComponent.jsx';
import QuestionsRequirementComponent from '../../components/Requirement/QuestionsRequirementComponent.jsx';
import ApplicantsRequirementsComponent from '../../components/Requirement/ApplicantsRequirementsComponent.jsx';
import { toast } from 'react-toastify';
import ModalElement from '../../components/Elements/ModalElement.jsx';

const RequirementView = () => {
  const { id } = useParams(); // Accede al parámetro dinámico
  const [requeriment, setRequeriment] = useState([]);
  const [activeTab, setActiveTab] = useState('info');
  const [artistData, setArtistData] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [alreadyApplied, setAlreadyApplied] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
  const [isBasicProfileCompleteModalOpen, setBasicProfileCompleteModalOpen] = useState(false);

  const { user } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    user ? fetchProfileId() : fetchRequirement();
  }, []);

  useEffect(() => {
    user && fetchRequirement();
  }, []);

  useEffect(() => {}, [alreadyApplied]);

  const breadcrumbs = [
    {
      label: `${user ? 'Dashboard' : 'Inicio'}`,
      href: `${
        user
          ? user?.roleId == 1
            ? '/admin/dashboard'
            : user?.roleId == 2
            ? '/dashboard'
            : '/artist/dashboard'
          : '/'
      }`
    },
    {
      label: `${
        user ? (user.roleId == 3 ? 'Buscador de Requerimiento' : 'Mis requerimientos') : 'Inicio'
      }`,
      href: `${
        user
          ? user.roleId == 3
            ? '/requirements-finder'
            : '/own-requirements'
          : '/requirements-finder'
      }`
    },
    { label: 'Requerimiento' }
  ];

  const handleSetApplicant = () => {
    setConfirmModalOpen(true);
    //
  };

  const fetchRequirement = async () => {
    try {
      const { error, data } = await axiosResponse({ url: `/requirements/get-one/${id}` });

      if (!error) {
        setRequeriment(data);
        if (data?.applicant.length > 0) {
          const transformedData = data.applicant.map((applicant) => ({
            name:
              applicant.artists.profiles.name + ' ' + applicant.artists.profiles.lastName ||
              applicant.artists.profiles.companyName,
            id: applicant.artists.profileId,
            experiencies: applicant.artists.experience + ' ' + 'años' || 'Sin experiencia',
            specialities: applicant.artists.specialities.replace(/[[\]']/g, '').replace(/,/g, ', ')
            // actions: [(e) => handleOpenModal(e)]
          }));

          setApplicants(transformedData);
          const artistIds = data.applicant.map((applicant) => applicant.artists.id);

          if (user?.roleId == 3 && alreadyApplied == null) {
            if (artistIds.includes(user?.id)) {
              setAlreadyApplied(true);
            } else {
              setAlreadyApplied(false);
            }
          }
        } else {
          if (user?.roleId == 3) {
            setAlreadyApplied(false);
          }
        }
        setLoading(false);
      } else {
        navigate('/requirements-finder');
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
    setLoading(false);
  };

  const fetchProfileId = async () => {
    try {
      const { error, data } = await axiosResponse({
        url: `/profiles/check-user/${user.uid}`,
        method: 'get'
      });

      if (!error) {
        if (user.roleId == 3) {
          const res = await axiosResponse({
            url: `/profiles/get-artist-id/${data.id}`,
            method: 'get'
          });
          if (!error) {
            setArtistData(res.data);
          }
        }
      }
    } catch (error) {
      console.error('Error al obtener el profileId:', error);
    }
  };

  const reloadQuestions = async () => {
    await fetchRequirement();
  };

  const handleRedirect = () => {
    navigate('/login');
  };

  const handleAddNewApplicant = async (id) => {
    try {
      const body = {
        requirementId: id,
        artistId: artistData,
        applicantStatusId: 1
      };
      const { error } = await axiosResponse({
        url: `/artist/create-applicant`,
        method: 'post',
        body
      });

      if (!error) {
        setAlreadyApplied(true);
        toast.success('Postulación enviada correctamente', { position: 'bottom-right' });
        setConfirmModalOpen(false);
      }
    } catch (error) {
      toast.success('Error al intentar postular', { position: 'bottom-right' });
      console.error('Error al intentar postular:', error);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <BreadcrumbElement items={breadcrumbs} />
        <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">Cargando</h1>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <BreadcrumbElement items={breadcrumbs} />
      {user && user?.roleId == 3 && !user.basicProfileComplete && (
        <div className="w-full flex justify-between text-center py-3 border-4 border-dashed border-warningDark bg-warningLight mb-4">
          <span></span>
          <span className=" text-black pl-4">
            Completa tu perfil para poder postular a requerimientos
          </span>
          <span
            onClick={() => navigate('/artist/edit-profile')}
            className="pr-4 cursor-pointer hover:underline"
          >
            Ir a completar
          </span>
        </div>
      )}
      <div className={` mb-4`}>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Ver Requerimiento
            </h1>
            {user && user.roleId == 2 ? (
              <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
                Revisa a continuación el detalle de tu requerimiento
              </p>
            ) : (
              <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
                Revisa a continuación el detalle de este requerimiento y si es de tu interés, puedes
                postular. Si tienes dudas, puedes usar la sección de preguntas y respuestas
                públicas.
              </p>
            )}
          </div>

          {alreadyApplied == true && (
            <div>
              <p className="text-2xl font-semibold italic text-dark">Postulación enviada</p>
            </div>
          )}

          {alreadyApplied == false && (
            <ButtonElement
              size="m"
              text="Enviar postulación"
              variant="magenta"
              disabled={alreadyApplied || !user.basicProfileComplete}
              onClick={handleSetApplicant}
            />
          )}
        </div>
      </div>

      <div
        className={`grid grid-cols-1 ${
          user && (user.roleId == 2 || user.roleId == 1) ? 'md:grid-cols-3' : 'md:grid-cols-2'
        } w-full justify-between gap-2 items-center mb-4`}
      >
        <div
          className={`bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md border-b-4 transition-all ${
            activeTab == 'info' ? 'border-secondaryLight' : 'border-transparent'
          }  cursor-pointer`}
          onClick={() => setActiveTab('info')}
        >
          <p className="uppercase text-sm font-semibold">información de Requerimiento</p>
        </div>

        <div
          className={`bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md border-b-4 transition-all ${
            activeTab == 'questions' ? 'border-secondaryLight' : 'border-transparent'
          }  cursor-pointer`}
          onClick={() => setActiveTab('questions')}
        >
          <p className="uppercase text-sm font-semibold">Preguntas y respuestas</p>
        </div>

        {user && (user.roleId == 2 || user.roleId == 1) && (
          <div
            className={`bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md border-b-4 transition-all ${
              activeTab == 'applicants' ? 'border-secondaryLight' : 'border-transparent'
            }  cursor-pointer`}
            onClick={() => setActiveTab('applicants')}
          >
            <p className="uppercase text-sm font-semibold">Postulantes</p>
          </div>
        )}
      </div>
      {activeTab == 'info' && (
        <InfoRequirementComponent requerimentData={requeriment} loading={loading} />
      )}
      {activeTab == 'questions' && (
        <QuestionsRequirementComponent
          questions={requeriment.questions}
          requirementId={requeriment.id}
          reloadQuestions={reloadQuestions}
        />
      )}
      {activeTab == 'applicants' && (
        <ApplicantsRequirementsComponent applicants={applicants} requirementId={requeriment.id} />
      )}

      <ModalElement
        isOpen={isConfirmModalOpen}
        closeModal={() => setConfirmModalOpen(false)}
        continueFunction={() => handleAddNewApplicant(requeriment.id)}
        cancelBtnMessage="Cancelar"
        continueBtnMessage="Confirmar"
        cancelButton
        continueButton
        title={'Postular al requerimiento'}
        subtitle={'Confirma la postulacion al requerimiento'}
      />

      <ModalElement
        isOpen={isBasicProfileCompleteModalOpen}
        closeModal={() => setBasicProfileCompleteModalOpen(false)}
        continueFunction={() => navigate('/artist/edit-profile')}
        cancelBtnMessage="Cancelar"
        continueBtnMessage="Ir a completar"
        cancelButton
        continueButton
        title={'Completa tu perfil'}
        subtitle={
          'Para postular a un requerimiento, primero debes completar tu información de perfil'
        }
      />
    </MainLayout>
  );
};

export default RequirementView;
