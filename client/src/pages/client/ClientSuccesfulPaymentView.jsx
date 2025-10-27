import ClientLayout from '../../layouts/ClientLayout.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';

const ClientSuccesfulPaymentView = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [transaction, setTransaction] = useState(null);
  const { matchId } = useParams();

  const handleGoToMatch = async () => {
    const { error, data } = await axiosResponse({
      url: `/match/create-first-status/${matchId}`,
      method: 'post'
    });

    if (!error) {
      navigate(`/match-stages/${matchId}`);
    }
  };
  useEffect(() => {
    fetchTransaction();
  }, []);

  const fetchTransaction = async () => {
    try {
      setLoading(true);

      const { error, data } = await axiosResponse({
        url: `/match/match-with-transaction/${matchId}`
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
  return (
    <ClientLayout>
      <div className="w-full  flex justify-center">
        <div className="bg-white p-4 w-[40%] rounded-md shadow-md mt-4">
          <h3 className="text-center my-4 font-bold text-2xl text-success">Pago Exitoso</h3>
          <p>
            <strong>¡FELICITACIONES! </strong>
            Acabas de realizar el pago de tu requerimiento. El artista será notificado para inciar
            el proceso de comunicación entre ustedes.
          </p>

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
                  ${transaction == null ? '' : transaction?.budget.toLocaleString('es')}
                </td>
              </tr>
              <tr>
                <td className="py-2">Comisión de creatimatch</td>
                <td className="py-2">
                  ${transaction == null ? '' : transaction?.commisionAmount.toLocaleString('es')}
                </td>
              </tr>
              <tr>
                <td className="py-2 font-bold">TOTAL</td>
                <td className="py-2">
                  ${transaction == null ? '' : transaction?.total.toLocaleString('es')}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="w-full flex flex-col items-center justify-center gap-2 mb-4 mt-8">
            <ButtonElement
              text="Ir a mis matches"
              variant="magenta"
              className="mt-4 sm:mt-0 sm:ml-4 w-full sm:w-auto"
              size="m"
              onClick={handleGoToMatch}
            />
          </div>
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientSuccesfulPaymentView;
