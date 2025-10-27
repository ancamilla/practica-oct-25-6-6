'use strict';

const commisionData = [
    { percent: 1, is_active:true, created_at: new Date(), updated_at: new Date() },
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('commisions', commisionData, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete(
            'commisions',
            {
              percent: commisionData.map((commision) => commision.percent)
            },
            {}
        );
    }
};
