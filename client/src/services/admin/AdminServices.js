import { axiosResponse } from '../../helpers/responses.js';

// Artes y Servicios

export const createNewArt = async ({ name, color }) => {


	


	return await axiosResponse({
		url: '/art-services/create',
		method: 'post',
		body: { artName: name, color }
	});
};

export const addService = async ({ artId, serviceName }) => {
	return await axiosResponse({
		url: '/art-services/create-service',
		method: 'post',
		body: { artTypeId: artId, serviceName }
	});
};

export const updateArt = async ({ artId, artName, color, services }) => {
	return await axiosResponse({
		url: `/art-services/update/${artId}`,
		method: 'put',
		body: { artName, color, services }
	});
};
export const updateService = async ({ serviceId, name }) => {
	return await axiosResponse({
		url: `/art-services/update-service/${serviceId}`,
		method: 'put',
		body: { name }
	});
};

// Comisiones

export const fetchAllCommisions = async () => {
	return await axiosResponse({ url: '/commisions/all' });
};

export const handleModifyCommision = ({ newCommision }) => {
	console.log('Se modifico correctamente la comision', newCommision);

	return true;
};

// Caracteristicas
export const fetchAllCharacteristics = async () => {
	return await axiosResponse({ url: '/commisions/all' });
};
