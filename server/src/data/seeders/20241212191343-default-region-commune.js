'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Insertar regiones
    await queryInterface.bulkInsert('regionCoverages', [
      { name: 'Santiago', created_at: new Date(), updated_at: new Date() },
      { name: 'Providencia', created_at: new Date(), updated_at: new Date() },
      { name: 'Las Condes', created_at: new Date(), updated_at: new Date() },
      { name: 'La Florida', created_at: new Date(), updated_at: new Date() },
      { name: 'Maipú', created_at: new Date(), updated_at: new Date() },
      { name: 'Ñuñoa', created_at: new Date(), updated_at: new Date() },
      { name: 'Puente Alto', created_at: new Date(), updated_at: new Date() },
      { name: 'San Bernardo', created_at: new Date(), updated_at: new Date() },
      { name: 'La Cisterna', created_at: new Date(), updated_at: new Date() },
      { name: 'Vitacura', created_at: new Date(), updated_at: new Date() },
    ]);

    // Insertar comunas
    await queryInterface.bulkInsert('communes', [
      { region_coverage_id: 1, name: 'Centro', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 1, name: 'Estación Central', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 1, name: 'Recoleta', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 2, name: 'Pedro de Valdivia Norte', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 2, name: 'Los Leones', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 2, name: 'Bellavista', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 3, name: 'El Golf', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 3, name: 'San Carlos de Apoquindo', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 3, name: 'Manquehue', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 4, name: 'Los Quillayes', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 4, name: 'Villa O’Higgins', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 4, name: 'San José de la Estrella', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 5, name: 'Ciudad Satélite', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 5, name: 'El Abrazo', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 5, name: 'Camino a Rinconada', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 6, name: 'Plaza Ñuñoa', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 6, name: 'Villa Olímpica', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 6, name: 'Parque San Eugenio', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 7, name: 'Bajos de Mena', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 7, name: 'La Cumbre', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 7, name: 'El Peral', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 8, name: 'San Francisco', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 8, name: 'Lo Blanco', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 8, name: 'Chena', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 9, name: 'Lo Ovalle', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 9, name: 'La Cisterna Centro', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 9, name: 'San Ramón', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 10, name: 'Santa María de Manquehue', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 10, name: 'Lo Curro', created_at: new Date(), updated_at: new Date() },
      { region_coverage_id: 10, name: 'Jardín del Este', created_at: new Date(), updated_at: new Date() },
    ]);
  },

  async down(queryInterface, Sequelize) {
    // Eliminar comunas
    await queryInterface.bulkDelete('communes', null, {});
    // Eliminar regiones
    await queryInterface.bulkDelete('regionCoverages', null, {});
  },
};
