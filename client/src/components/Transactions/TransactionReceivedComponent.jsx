import React, { useEffect, useState } from 'react';
import TableComponent from '../TableComponent.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/es';
import { useNavigate } from 'react-router-dom';

dayjs.extend(relativeTime);
dayjs.locale('es');

const TransactionReceivedComponent = () => {
  const [receives, setReceives] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchReceived();
  }, []);

  const fetchReceived = async () => {
    try {
      const { error, data, msg } = await axiosResponse({ url: '/requirements/get-received-paids' });
      if (!error) {
        const formatData = data.map((match) => ({
          ...match,
          date: dayjs(match.PaymentDay).locale('es').format('D [de] MMMM [de] YYYY'),
          total: '$' + match.totalIncome.toLocaleString('es'),
          status: match.matchStatus,
          service: match.ServiceName,
          actions: [
            () => navigate(`/admin/view-requirement/2/${match.requirementId}`),
            () => navigate(`/admin/match-stage/${match.matchId}/2`)
          ]
        }));
        setReceives(formatData);
      } else {
        console.error(msg);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };

  const clientsColumns = [
    { header: 'Nombre del Requerimiento', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Servicio', accessor: 'service', sortable: true, align: 'left' },
    { header: 'Ingreso Total', accessor: 'total', sortable: true, align: 'center' },
    { header: 'Fecha de pago', accessor: 'date', sortable: true, align: 'center' },
    { header: 'Estado del match', accessor: 'status', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver Requerimiento', 'Ver Match'],
      sortable: true,
      align: 'right'
    }
  ];

  return (
    <TableComponent
      searchColumns={['name', 'email', 'status']}
      pagination
      columns={clientsColumns}
      rows={receives}
      options
    />
  );
};

export default TransactionReceivedComponent;
