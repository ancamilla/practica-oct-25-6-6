import { useEffect, useState } from 'react';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import ArtistLayout from '../../layouts/ArtistLayout.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import { useUser } from '../../context/userContext.jsx';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const ArtistApplicationsView = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false); // Estado para abrir/cerrar el menú de filtros
  const [myRequirements, setMyRequirements] = useState([]);

  const { user } = useUser();

  useEffect(() => {
    fetchProfileId();
  }, []);

  const navigate = useNavigate();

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
          if (!res.error) {
            const res2 = await axiosResponse({
              url: `artist/get-applicants/${res.data}`
            });
            if (!res2.error) {
              const transformedData = res2.data.map((req) => ({
                id: req.requirementId,
                name: req.requirementName,
                serviceType: req.serviceName,
                budget: `$ ${req.budget.toLocaleString('es-CL')} CLP`,
                region: req.regionName,
                commune: req.communeName,
                applicantStatusName: req.applicantStatusName,
                estimatedTime: `${req.estimatedTime} semanas`,
                awardDate: dayjs(req.awardDate).locale('es').format('D [de] MMMM [de] YYYY')
              }));
              setMyRequirements(transformedData);
            }
          }
        }
      }
    } catch (error) {
      console.error('Error al obtener el profileId:', error);
    }
  };

  const columns = [
    { header: 'Requerimiento', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Tipo de Servicio', accessor: 'serviceType', sortable: true, align: 'center' },
    { header: 'Presupuesto', accessor: 'budget', sortable: true, align: 'center' },
    { header: 'Región', accessor: 'region', sortable: true, align: 'center' },
    { header: 'Comuna', accessor: 'commune', sortable: true, align: 'center' },
    { header: 'Plazo', accessor: 'estimatedTime', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'applicantStatusName', sortable: true, align: 'center' },
    { header: 'Fecha de adjudicación', accessor: 'awardDate', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver Detalles'],
      sortable: true,
      align: 'right' // Nombres de los botones
    }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/artist/dashboard' },
    { label: 'Mis postulaciones' }
  ];

  const handleRedirect = (id) => {
    navigate(`/view-requirement/${id}`);
  };

  return (
    <ArtistLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Mis postulaciones
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Visualiza y gestiona desde aquí tus postulaciones activas.
            </p>
          </div>
        </div>
      </div>
      <TableComponent
        searchColumns={['name', 'email', 'status']}
        advanced
        pagination
        rowsPerPage={6}
        columns={columns}
        rows={myRequirements}
        options
        optionMsg="Ver Postulación"
        singleOption={true}
        singleOptionFunction={handleRedirect}
      />

      {/* Sidebar de filtros avanzados */}
      <div
        className={`fixed inset-0 z-40 flex transition-all duration-300 ${
          isFiltersOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* Fondo oscuro */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50"
          onClick={() => setIsFiltersOpen(false)} // Cerrar el menú al hacer clic en el fondo
        ></div>
      </div>
    </ArtistLayout>
  );
};

export default ArtistApplicationsView;
