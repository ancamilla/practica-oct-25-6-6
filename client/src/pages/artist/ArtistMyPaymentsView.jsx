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

const ArtistMyPaymentsView = () => {
  const [myPayments, setMyPayments] = useState([]);

  const { user } = useUser();

  useEffect(() => {
    fetchProfileId();
  }, []);

  const navigate = useNavigate();

  const fetchProfileId = async () => {
    try {
      const { error, data } = await axiosResponse({
        url: `requirements/artist-payments/${user.id}`
      });
      if (!error) {
        const formatData = data.map((item) => ({
          ...item,
          PaymentDay: dayjs(item.PaymentDay).locale('es').format('D [de] MMMM [de] YYYY'),
          totalPayed: '$' + item.totalPayed.toLocaleString('es') + 'CLP'
        }));

        setMyPayments(formatData);
      }
    } catch (error) {
      console.error('Error al obtener el profileId:', error);
    }
  };

  const columns = [
    { header: 'Requerimiento', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Tipo de Servicio', accessor: 'ServiceName', sortable: true, align: 'center' },
    { header: 'Estado', accessor: 'matchStatus', sortable: true, align: 'center' },
    { header: 'Fecha de pago', accessor: 'PaymentDay', sortable: true, align: 'center' },
    { header: 'Monto', accessor: 'totalPayed', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver Requerimiento'],
      sortable: true,
      align: 'right' // Nombres de los botones
    }
  ];

  const breadcrumbs = [{ label: 'Dashboard', href: '/artist/dashboard' }, { label: 'Mis pagos' }];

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
              Mis Pagos
            </h1>
            <p className="text-sm sm:text-base text-gray-600 tracking-wider mt-1 sm:mt-0">
              Registro de los pagos por requerimiento.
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
        rows={myPayments}
        options
        optionMsg="Ver Requerimiento"
        singleOption={true}
        singleOptionFunction={handleRedirect}
      />
    </ArtistLayout>
  );
};

export default ArtistMyPaymentsView;
