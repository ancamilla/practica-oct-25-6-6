/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import ButtonElement from './ButtonElement.jsx';
import MultiSelectElement from './MultiSelectElement.jsx';
import { axiosResponse } from '../../helpers/responses.js';
import InputElement from './InputElement.jsx';
import { regions } from '../../helpers/regionData.js';

const FilterSidebarComponent = ({ isOpen, onApplyFilters, onClose, onClearFilters }) => {
  const [filters, setFilters] = useState({
    serviceType: [],
    budget: { min: 1, max: 2 },
    region: [],
    estimatedTime: { min: 1, max: 2 } // Semanas
  });
  const [initialFilters, setInitialFilters] = useState({
    serviceType: [],
    budget: { min: 1, max: 2 },
    region: [],
    estimatedTime: { min: 1, max: 2 } // Semanas
  });
  const [artAndServices, setArtAndServices] = useState([]);
  const [regionsOptions, setRegionsOptions] = useState([]);

  useEffect(() => {
    fetchArtAndServices();
    getRegionOptions();
    fetchfilterValues();
  }, []);

  const fetchArtAndServices = async () => {
    try {
      const { error, data } = await axiosResponse({ url: '/art-services/all' });

      if (!error) {
        setArtAndServices(data);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };

  const fetchfilterValues = async () => {
    try {
      const { error, data } = await axiosResponse({ url: '/requirements/filters' });

      if (!error) {
        const { minBudget, maxBudget, minEstimatedTime, maxEstimatedTime } = data;

        setFilters((prevFilters) => ({
          ...prevFilters,
          budget: { min: minBudget, max: maxBudget },
          estimatedTime: { min: minEstimatedTime, max: maxEstimatedTime }
        }));
        
        setInitialFilters((prevFilters) => ({
          ...prevFilters,
          budget: { min: minBudget, max: maxBudget },
          estimatedTime: { min: minEstimatedTime, max: maxEstimatedTime }
        }));
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
  };

  // Manejar cambios en los campos del formulario
  const handleInputChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const getRegionOptions = async () => {
    const res = regions.map((region) => ({
      value: region.region,
      label: region.region
    }));
    setRegionsOptions(res);
  };

  const handleBudgetChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      budget: {
        ...prev.budget,
        [field]: value // Asegurar que el valor sea numérico
      }
    }));
  };

  // Aplicar filtros y pasar los datos al componente padre
  const handleApplyFilters = () => {
    onApplyFilters(filters);
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
    onClearFilters();
  };

  const servicesOptions = artAndServices
    .flatMap((art) => art.services)
    .map((service) => ({
      value: service.name,
      label: service.name
    }));

  return (
    <div
      className={`fixed top-0 right-0 w-[28rem] mt-16 bg-white shadow-xl h-screen h-max-screen transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="p-4 pb-[5rem] relative  h-full b-2 overflow-auto">
        {/* Botón para cerrar */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold"
          aria-label="Cerrar"
        >
          &times;
        </button>

        <h2 className="text-xl font-semibold text-dark mb-8">Filtros Avanzados</h2>
        {/* Contenido de los filtros */}
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-5">
            <div>
              <label className="flex text-md items-center font-bold text-dark dark:text-white">
                Tipo de Servicio
              </label>

              <MultiSelectElement
                options={servicesOptions}
                value={filters.serviceType}
                onChange={(value) => handleInputChange('serviceType', value)}
                placeholder="Seleccione tipo de servicio"
                disabled={false}
              />
            </div>

            {/* Mostrar las selecciones actuales */}
            {filters.serviceType.length > 0 && (
              <div className="text-sm text-gray-700  w-full">
                {filters.serviceType.length > 0 && (
                  <div className="text-sm text-gray-700 grid grid-cols-2 gap-2 ">
                    {filters.serviceType.map((serviceId) => {
                      const service = servicesOptions.find((option) => option.value === serviceId);
                      return (
                        <p key={service.label} className="p-2 rounded-lg bg-primaryLight">
                          {service.label}
                        </p>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="flex text-md items-center font-bold mb-1 text-dark dark:text-white">
                Presupuesto
              </label>
              <div className="flex justify-between gap-2">
                <InputElement
                  type="number"
                  label="Mínimo"
                  name="minBudget"
                  value={filters.budget.min}
                  onChange={(e) => handleBudgetChange('min', e.target.value)}
                />
                <InputElement
                  type="number"
                  label="Máximo"
                  name="maxBudget"
                  value={filters.budget.max}
                  onChange={(e) => handleBudgetChange('max', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="flex text-md items-center font-bold text-dark dark:text-white">
                Región
              </label>
              <MultiSelectElement
                options={regionsOptions} // Debes generar las opciones de región
                value={filters.region}
                onChange={(value) => handleInputChange('region', value)}
                placeholder="Seleccione región"
                disabled={false}
              />
            </div>
            {filters.region.length > 0 && (
              <div className="text-sm text-gray-700  w-full">
                {filters.region.length > 0 && (
                  <div className="text-sm text-gray-700 grid grid-cols-2 gap-2 ">
                    {filters.region.map((serviceId) => {
                      const service = regionsOptions.find((option) => option.value === serviceId);
                      return service ? (
                        <p key={service.label} className="p-2 rounded-lg bg-primaryLight">
                          {service.label}
                        </p>
                      ) : (
                        serviceId
                      ); // Mostrar el nombre si se encuentra, o el ID si no
                    })}
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="flex text-md items-center font-bold mb-1 text-dark dark:text-white">
                Tiempo Estimado de ejecución (semanas)
              </label>
              <div className="flex justify-between gap-2">
                <InputElement
                  type="number"
                  label="Mínimo"
                  name="minTime"
                  placeholder="1"
                  value={filters.estimatedTime.min}
                  onChange={(e) =>
                    handleInputChange('estimatedTime', {
                      ...filters.estimatedTime,
                      min: e.target.value
                    })
                  }
                />
                <InputElement
                  type="number"
                  label="Máximo"
                  name="maxTime"
                  placeholder="52"
                  value={filters.estimatedTime.max}
                  onChange={(e) =>
                    handleInputChange('estimatedTime', {
                      ...filters.estimatedTime,
                      max: e.target.value
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex w-full justify-end gap-2 mt-4">
            <ButtonElement size="s" text="Aplicar Filtros" onClick={handleApplyFilters} />
            <ButtonElement
              size="s"
              text="Limpiar Filtros"
              variant="greenOutline"
              onClick={handleClearFilters}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default FilterSidebarComponent;
