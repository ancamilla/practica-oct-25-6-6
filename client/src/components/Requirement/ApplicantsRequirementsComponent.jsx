/* eslint-disable react/prop-types */
import { useNavigate } from 'react-router-dom';
import TableComponent from '../../components/TableComponent.jsx';
import { useUser } from '../../context/userContext.jsx';

const ApplicantsRequirementsComponent = ({ applicants = {}, requirementId }) => {
  const navigate = useNavigate();
  const { user } = useUser();

  const columns = [
    { header: 'Nombre Completo', accessor: 'name', sortable: true, align: 'left' },
    { header: 'Especialidades', accessor: 'specialities', sortable: true, align: 'center' },
    { header: 'Experiencia', accessor: 'experiencies', sortable: true, align: 'center' },
    {
      header: 'Acciones',
      accessor: 'actions',
      buttons: ['Ver Detalles'],
      sortable: true,
      align: 'right' // Nombres de los botones
    }
  ];

  const handleRedirect = (id) => {
    if (user.roleId == 1) {
      navigate(`/admin/view-applicant/${requirementId}/${id}`);
    } else {
      navigate(`/view-applicant/${requirementId}/${id}`);
    }
  };

  return (
    <div>
      <TableComponent
        searchColumns={['name', 'email', 'place']}
        advanced
        pagination
        columns={columns}
        rows={applicants} // Cambiado para usar los requisitos filtrados
        options
        optionMsg="Ver ficha del artista"
        singleOption={true}
        singleOptionFunction={handleRedirect}
      />
    </div>
  );
};

export default ApplicantsRequirementsComponent;
