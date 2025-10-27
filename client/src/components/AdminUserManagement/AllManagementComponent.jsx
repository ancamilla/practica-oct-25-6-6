import BreadcrumbElement from '../Elements/BreadcrumbElement.jsx';
import TableComponent from '../TableComponent.jsx';

const AllManagementComponent = () => {
	const handleEdit = (item) => {
		console.log('se edito', item.name);
	};
	const handleDelete = (item) => {
		console.log('se elimino', item.name);
	};
	const rows = [
		{
			id: 1,
			name: 'Administrador 1',
			email: 'somemail@gmail.com',
			status: 'Activo',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 2,
			name: 'Administrador 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 3,
			name: 'cliente 1',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 4,
			name: 'cliente 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 5,
			name: 'artista 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 6,
			name: 'artista 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 7,
			name: 'cliente 1',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 8,
			name: 'cliente 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 9,
			name: 'artista 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 10,
			name: 'artista 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 11,
			name: 'cliente 1',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 12,
			name: 'cliente 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 13,
			name: 'artista 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 14,
			name: 'artista 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 15,
			name: 'cliente 1',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 16,
			name: 'cliente 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		},
		{
			id: 17,
			name: 'artista 2',
			email: 'someMail2@gmail.com',
			status: 'Invitado',
			actions: [handleEdit, handleDelete]
		}
	];

	const columns = [
		{ header: 'Id', accessor: 'id', sortable: true, align: 'right' },
		{ header: 'Nombre', accessor: 'name', sortable: true, align: 'left' },
		{ header: 'Correo', accessor: 'email', sortable: true, align: 'left' },
		{ header: 'Estado', accessor: 'status', sortable: true, align: 'center' },
		{
			header: 'Acciones',
			accessor: 'actions',
			buttons: ['Editar', 'Eliminar'],
			sortable: true,
			align: 'right' // Nombres de los botones
		}
	];

	const breadcrumbs = [
		{ label: 'Dashboard', href: '/admin/dashboard' },
		{ label: 'Usuarios', href: '/admin/users' }
	];

	return (
		<div>
			<BreadcrumbElement items={breadcrumbs} />
			<div className="mb-4">
				<h1 className="text-4xl font-bold tracking-wide">Gestión de usuarios general</h1>
				<p className="tracking-wider">Aqui gestiona todos los usuarios</p>
			</div>
			<TableComponent columns={columns} rows={rows} options />
		</div>
	);
};

export default AllManagementComponent;
