import ClientLayout from '../../layouts/ClientLayout.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';

const ClientTransactionConfirmView = () => {
  const navigate = useNavigate();

  // http://localhost:5173/payment-confirm?token=52fbd3210568ca0cd4b0b4fd7b6771bc-15492&estado=NOK&orden_id=1

  const [searchParams] = useSearchParams();
  const tokenFull = searchParams.get('token');

  const token = tokenFull ? tokenFull.split('-')[0] : '';
  const estado = searchParams.get('estado');
  const ordenId = searchParams.get('orden_id');

  const [loading, setLoading] = useState(true);
  const [transaction, setTransaction] = useState(null);
  const { requirementId, artistId, clientId } = useParams();

  const handleGoToMatch = async () => {
    navigate(`/own-matches`);
  };
  const handleAnotherAttempt = async () => {
    navigate(`/own-matches`);
  };
  useEffect(() => {
    if (estado == 'OK') {
      fetchTransaction();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchTransaction = async () => {
    try {
      setLoading(true);

      const { error, data } = await axiosResponse({
        url: `/match/match-with-transaction/${requirementId}/${artistId}/${clientId}`
      });

      if (!error) {
        setTransaction(data);
      }
    } catch (error) {
      console.error('Error al obtener características:', error);
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <p>loading</p>;
  return (
    <ClientLayout>
      <div className="w-full  flex justify-center">
        <div className="bg-white p-4 w-[40%] rounded-md shadow-md mt-4">
          <h3
            className={`text-center my-4 font-bold text-2xl ${
              estado === 'OK' ? 'text-success' : 'text-danger '
            }
 `}
          >
            {estado === 'OK' ? 'Pago Exitoso' : 'Pago Fallido'}
          </h3>
          <p>
            {estado === 'OK' ? <strong>¡FELICITACIONES! </strong> : <strong>Es una pena. </strong>}
            {estado === 'OK'
              ? 'Acabas de realizar el pago de tu requerimiento. El artista será notificado para iniciar el proceso de comunicación entre ustedes.'
              : 'Hubo un problema con tu pago. Por favor, intenta nuevamente o contacta soporte.'}
          </p>

          {estado === 'OK' ? (
            <div>
              <h3 className="font-bold mt-4">Requerimiento</h3>
              <td className="py-2">{transaction == null ? '' : transaction?.requirementName}</td>
              <h3 className="font-bold mt-4">Artista Seleccionado</h3>
              <td className="py-2">{transaction == null ? '' : transaction?.artistName}</td>

              <table className="w-full my-2">
                <thead className="border-b-[1px]">
                  <tr>
                    <th className="font-bold uppercase text-left">Concepto</th>
                    <th className="font-bold uppercase text-left">Monto</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2">Monto del requerimiento</td>
                    <td className="py-2">
                      ${transaction == null ? '' : transaction?.budget?.toLocaleString('es')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">Comisión de creatimatch</td>
                    <td className="py-2">
                      $
                      {transaction == null
                        ? ''
                        : transaction?.commisionAmount?.toLocaleString('es')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold">TOTAL</td>
                    <td className="py-2">
                      ${transaction == null ? '' : transaction?.total?.toLocaleString('es')}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="w-full flex flex-col items-center justify-center gap-2 mb-4 mt-8">
                <ButtonElement
                  text="Ir al Match"
                  variant="magenta"
                  className="mt-4 sm:mt-0 sm:ml-4 w-full sm:w-auto"
                  size="m"
                  onClick={handleGoToMatch}
                />
              </div>
            </div>
          ) : (
            <div className="mt-4">
              <h3>Algunos de los problemas pueden ser:</h3>
              <ul className="ml-4 mt-4">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-dark" /> Problemas con el sistema de pago
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-dark" /> Problemas con con tu banco
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-dark" /> Problemas con tu conexión a
                  internet
                </li>
              </ul>
              <div className="w-full flex flex-col items-center justify-center gap-2 mb-4 mt-8">
                <ButtonElement
                  text="Volver a intentar"
                  variant="magenta"
                  className="mt-4 sm:mt-0 sm:ml-4 w-full sm:w-auto"
                  size="m"
                  onClick={() => navigate(`/resume/${requirementId}/${artistId}`)}
                />
                <ButtonElement
                  text="Volver"
                  variant="outlineMagenta"
                  className="mt-4 sm:mt-0 sm:ml-4 w-full sm:w-auto"
                  size="m"
                  onClick={() => navigate('/own-requirements')}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientTransactionConfirmView;
