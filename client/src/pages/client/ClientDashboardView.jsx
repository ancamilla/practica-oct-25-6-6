import ClientLayout from '../../layouts/ClientLayout.jsx';
import BreadcrumbElement from '../../components/Elements/BreadcrumbElement.jsx';
import TableComponent from '../../components/TableComponent.jsx';
import { useUser } from '../../context/userContext.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';
import { useNavigate } from 'react-router-dom';
import ModalElement from '../../components/Elements/ModalElement.jsx';
import CheckboxElement from '../../components/Elements/CheckboxElement.jsx';
import AnimatedIconSvgComponent from '../../components/svg/AnimatedIconSvgComponent.jsx';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const ClientDashboardView = () => {
  const { user, updateUser } = useUser();

  const navigate = useNavigate();

  const breadcrumbs = [{ label: 'dashboard', href: '/dashboard' }];

  const [dashboardData, setDashboardData] = useState([]);
  const [rowData, setRowData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [check, setChecked] = useState(false);
  const [check1, setChecked1] = useState(false);

  useEffect(() => {
    if (user.acceptInitialModal) {
      setIsModalOpen(true);
    }
    fetchDashboardData();
  }, []);

  const handleAccept = () => {
    updateUser({ ...user, acceptInitialModal: true });
    setIsModalOpen(false);
  };

  const fetchDashboardData = async () => {
    try {
      const { error, data, msg } = await axiosResponse({
        url: `/profiles/client-dashboard/${user.id}`
      });
      if (!error) {
        const formatRow = data.formatTableData.map((item) => ({
          ...item,
          awardDate: dayjs(item.awardDate).locale('es').format('D [de] MMMM [de] YYYY')
        }));

        setRowData(formatRow);
        setDashboardData(data.info);
      } else {
        console.error(msg);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };

  const columns = [
    { header: 'Requerimiento', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Tipo de servicio', accessor: 'serviceName', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'status', sortable: true, align: 'center' },
    { header: 'Fecha Adjudicación', accessor: 'awardDate', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver Detalles'],
      sortable: true,
      align: 'right' // Nombres de los botones
    }
  ];

  return (
    <ClientLayout>
      <BreadcrumbElement items={breadcrumbs} />

      <div className="mb-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800">
              Hola {user?.name}!{' '}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Bienvenido a tu cuenta de Creatimatch
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 w-full justify-between gap-2 items-center mb-4">
        <div className="bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md">
          <p className="font-bold text:2xl md:text-4xl mr-4">{dashboardData.reqPublished}</p>
          <p className="uppercase text-sm font-semibold">Requerimientos creados</p>
        </div>
        <div className="bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md">
          <p className="font-bold text:2xl md:text-4xl mr-4">{dashboardData.reqActive}</p>
          <p className="uppercase text-sm font-semibold">Requerimientos en match</p>
        </div>
        <div className="bg-white w-full flex text-center items-center justify-between px-4 lg:px-0 md:justify-center py-2 md:px-12 md:py-6 rounded-md shadow-md">
          <p className="font-bold text:2xl md:text-4xl mr-4">{dashboardData.reqClosed}</p>
          <p className="uppercase text-sm font-semibold">Requerimientos cerrados</p>
        </div>
      </div>

      <p className="mb-4 font-semibold text-xl">Novedades de tus requerimientos</p>
      <TableComponent
        columns={columns}
        rows={rowData}
        rowsPerPage={4}
        pagination
        advanced
        options
        optionMsg="Ver requerimiento"
        singleOption={true}
        singleOptionFunction={(e) => navigate(`/view-requirement/${e}`)}
        searchColumns={['requirement', 'serviceType', 'status']} // Buscar solo en la columna "name"
        filterColumn="status"
        filterOptions={['Publicado', 'Match', 'Cerrado']}
      />
      <ModalElement isOpen={!user.acceptInitialModal}>
        <h2 className=" text-2xl font-bold mb-4">Términos y Condiciones</h2>
        {/* <div className='flex justify-center'>
          <AnimatedIconSvgComponent large={true} icon="checklist" className="w-20" />
        </div> */}
        <h4 className="mb-4">
          Para acceder a las funcionalidades de la plataforma, asegúrate de leer y aceptar nuestros
          Términos y Condiciones de Uso y nuestra Política de Privacidad.
        </h4>

        <div className="flex flex-col ">
          <div className="flex items-center">
            <CheckboxElement
              checkedData={check} // Ahora el estado se controla correctamente
              handleCheckboxChange={() => setChecked((prev) => !prev)}
              label=""
            />
            <p>
              He leído y acepto los{' '}
              {/* src={'/assets/files/Políticas de Privacidad de CREATIMATCH.pdf'} */}
              <span
                onClick={() => window.open('/terms-and-conditions', '_blank')}
                className="underline hover:text-magenta cursor-pointer"
              >
                términos y condiciones.
              </span>
            </p>
          </div>
          <div className="mb-4 flex items-center">
            <CheckboxElement
              checkedData={check1} // Ahora el estado se controla correctamente
              handleCheckboxChange={() => setChecked1((prev) => !prev)}
              label=""
            />
            <p>
              He leído y acepto las{' '}
              {/* src={'/assets/files/Términos y condiciones CREATIMATCH.pdf'} */}
              <span
                onClick={() => window.open('/privacy-policy', '_blank')}
                className="underline hover:text-magenta cursor-pointer"
              >
                políticas de privacidad.
              </span>
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            disabled={!check || !check1}
            className={`${
              !check || !check1
                ? 'cursor-not-allowed opacity-50'
                : 'cursor-pointer hover:bg-magenta transition-all hover:text-white'
            } flex border text-magenta border-magenta
             rounded-lg px-4 py-2 mt-8 gap-2  `}
            onClick={handleAccept}
          >
            Acepto
          </button>
        </div>
      </ModalElement>
    </ClientLayout>
  );
};

export default ClientDashboardView;
