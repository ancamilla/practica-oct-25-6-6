import React, { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/es';
import TablePendingComponent from '../TablePendingComponent.jsx';
import { ToastContainer, toast } from 'react-toastify';

dayjs.extend(relativeTime);
dayjs.locale('es');

const TransactionPendingComponent = () => {
  const [receives, setReceives] = useState([]);

  useEffect(() => {
    fetchReceived();
  }, []);

  const handleUploadSuccess = () => {
    toast.success('Comprobante cargado correctamente', {
      position: 'bottom-right',
      autoClose: 1500, // Duración en milisegundos
      onClose: fetchReceived
    });
  };

  const fetchReceived = async () => {
    try {
      const { error, data, msg } = await axiosResponse({ url: '/requirements/get-pendings-paids' });
      if (!error) {
        const transformData = data.map((item) => ({
          ...item,
          receiptDate: dayjs(item.receiptDate).locale('es').format('D [de] MMMM [de] YYYY'),
          ReleaseDate: dayjs(item.ReleaseDate).locale('es').format('D [de] MMMM [de] YYYY')
        }));

        setReceives(transformData);
      } else {
        console.error(msg);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };

  const ArtistColumns = [
    { header: 'Nombre del Requerimiento', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Fecha Recepcion', accessor: 'receiptDate', sortable: true, align: 'center' },
    { header: 'Plazo para liberar', accessor: 'ReleaseDate', sortable: true, align: 'center' },
    { header: 'Monto a liberar', accessor: 'totalIncome', sortable: true, align: 'center' },
    { header: 'Estado del match', accessor: 'matchStatus', sortable: true, align: 'right' },
    { header: 'Ver', accessor: 'actions', align: 'right' }
  ];

  return (
    <>
      <TablePendingComponent
        searchColumns={['name', 'email', 'status']}
        pagination
        columns={ArtistColumns}
        rows={receives}
        onUploadSuccess={handleUploadSuccess}
        options
      />
      <ToastContainer />
    </>
  );
};

export default TransactionPendingComponent;
