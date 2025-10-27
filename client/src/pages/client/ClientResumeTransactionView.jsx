import { useEffect, useState } from 'react';
import ClientLayout from '../../layouts/ClientLayout.jsx';
import ButtonElement from '../../components/Elements/ButtonElement.jsx';
import { useNavigate, useParams } from 'react-router-dom';
import { axiosResponse } from '../../helpers/responses.js';
import { useUser } from '../../context/userContext.jsx';

const ClientResumeTransactionView = () => {
  const [loading, setLoading] = useState(true);
  const [transaction, setTransaction] = useState(null);

  const { user } = useUser();

  const navigate = useNavigate();

  const { requirementId, artistId } = useParams();

  useEffect(() => {
    fetchTransaction();
  }, []);

  const fetchTransaction = async () => {
    try {
      setLoading(true);

      const { error, data } = await axiosResponse({
        url: `/requirements/payment-resume/${requirementId}/${artistId}/${user.profileId}`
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

  const handleGoToPaymentPlatform = async () => {
    try {
      const body = {
        monto: transaction?.totalAmount,
        email: transaction.clientEmail,
        requirementId,
        artistId,
        clientId: user.profileId
      };

      const { error, data } = await axiosResponse({
        url: `/match/transaction-payment`,
        method: 'post',
        body
      });
      if (!error) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Error al crear pago', error);
    }
  };

  // const handleGoToPaymentPlatform = async () => {
  //   try {
  //     const body = {
  //       artistId: Number(artistId),
  //       clientId: user.profileId,
  //       requirementId: Number(requirementId)
  //     };

  //     const { error, data } = await axiosResponse({
  //       url: `/match/create`,
  //       method: 'post',
  //       body
  //     });
  //     if (!error) {
  //       navigate(`/successful-payment/${data.matchId}`);
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const handleRevertTransaction = async () => {
    navigate(`/view-requirement/${requirementId}`);
  };

  return (
    <ClientLayout>
      <div className="w-full  flex justify-center">
        <div className="bg-white p-8 w-[40%] rounded-md shadow-md mt-4">
          <h3 className="text-center my-4 font-bold text-2xl">Resumen de pago de match</h3>
          <p>
            Para confirmar tu match debes realizar el pago del servicio. Este monto se calculará en
            base al presupuesto del requerimiento más la comisión
          </p>
          <h3 className="font-bold mt-4">Requerimiento</h3>
          <td className="py-2">{transaction == null ? '' : transaction?.requirementName}</td>
          <h3 className="font-bold mt-4">Artista Seleccionado</h3>
          <td className="py-2">{transaction == null ? '' : transaction?.artistName}</td>
          <table className="w-full my-2">
            <thead className="border-b-[1px] border-gray">
              <tr>
                <th className="font-bold uppercase text-left">Concepto</th>
                <th className="font-bold uppercase text-right">Monto</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2">Monto del requerimiento</td>
                <td className="py-2 text-right">
                  ${transaction?.budget ? transaction.budget.toLocaleString('es') : ''}
                </td>
              </tr>
              <tr>
                <td className="py-2">Comisión de creatimatch</td>
                <td className="py-2 text-right">
                  $
                  {transaction?.commisionAmount
                    ? transaction.commisionAmount.toLocaleString('es')
                    : ''}
                </td>
              </tr>
              <tr className="border-t-[1px] border-gray">
                <td className="py-2 font-bold">TOTAL</td>
                <td className="py-2 text-right">
                  ${transaction?.totalAmount ? transaction.totalAmount.toLocaleString('es') : ''}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="w-full flex flex-col items-center justify-center gap-2 mb-4 mt-8">
            <ButtonElement
              text="Ir A pagar"
              variant="magenta"
              className="mt-4 sm:mt-0 sm:ml-4 w-full sm:w-auto"
              size="m"
              onClick={handleGoToPaymentPlatform}
            />
            <ButtonElement
              text="Volver"
              variant="ghost"
              className="mt-4 sm:mt-0 sm:ml-4 w-full sm:w-auto"
              size="s"
              onClick={handleRevertTransaction}
            />
          </div>
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientResumeTransactionView;
