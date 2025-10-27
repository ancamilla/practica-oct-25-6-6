'use strict';

const matchStatus = [
    { name: 'Inicio de comunicación', description:'Se liberan datos de contacto. Se inicia comunicación', created_at: new Date(), updated_at: new Date() },
    { name: 'Inicio de obra ', description:'Lo realiza el artista para indicar que ya empezara con la obra.', created_at: new Date(), updated_at: new Date() },
    { name: 'Termino de obra', description:'Se entrega lo realizado por el artista.', created_at: new Date(), updated_at: new Date() },
    { name: 'Recibo conforme', description:'El cliente recibe conforme lo que el artista entrego.', created_at: new Date(), updated_at: new Date() }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('matchStatus', matchStatus, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete(
            'matchStatus',
            {
                name: matchStatus.map((applicantStat) => applicantStat.name)
            },
            {}
        );
    }
};
