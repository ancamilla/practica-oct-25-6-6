/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import InputElement from '../../Elements/InputElement.jsx';
import MultiSelectElement from '../../Elements/MultiSelectElement.jsx';
import { regions } from '../../../helpers/regionData.js';

const ServiceAddressComponent = ({
  onRegionChange,
  onCommuneChange,
  onAdressChange,
  errors,
  values
}) => {
  const [selectedRegion, setSelectedRegion] = useState([]);
  const [selectedCommunes, setSelectedCommunes] = useState([]);
  const [setCommunesOptions] = useState([]);
  const [address, setAddress] = useState([]);
  const [regionsOptions, setRegionsOptions] = useState([]);

  useEffect(() => {
    getRegionOptions();
  }, []);

  useEffect(() => {
    if (values) {
      handleRegionChange(values?.region);
      handleCommuneChange(values?.commune);
      setAddress([values.address]);
    }
  }, [values]);

  const handleRegionChange = (selectedRegion) => {
    setSelectedRegion(selectedRegion);
    const region = regions.find((r) => r.region === selectedRegion);
    if (region) {
      setCommunesOptions(region.comunas);
    }
    onRegionChange(selectedRegion);
  };

  const handleCommuneChange = (selectedCommunes) => {
    setSelectedCommunes(selectedCommunes);
    onCommuneChange(selectedCommunes);
  };

  const handleAdressChange = (e) => {
    setAddress(e.target.value);
    onAdressChange(e.target.value);
  };

  const getRegionOptions = async () => {
    const res = regions.map((region) => ({
      value: region.region,
      label: region.region
    }));
    setRegionsOptions(res);
  };

  const getCommuneOptions = () => {
    const res = regions.find((r) => r.region === selectedRegion[0]);

    if (res) {
      const comunes = res.comunas.map((comuna) => ({
        value: comuna,
        label: comuna
      }));

      return comunes;
    }

    return [];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full justify-between gap-2">
      <div className="w-full">
        <MultiSelectElement
          label="Región"
          options={regionsOptions}
          value={selectedRegion}
          onChange={handleRegionChange}
          placeholder="Seleccione Región"
          disabled={false}
          toggleClasses="bg-extraLight"
          dropdownClasses="border-dark"
          isMultiple={false}
          errorMessage="Región requerida"
          required
          error={errors?.regionName}
        />
      </div>

      <div className="w-full">
        <MultiSelectElement
          options={getCommuneOptions()}
          label="Comuna"
          value={selectedCommunes}
          onChange={handleCommuneChange}
          placeholder="Seleccione Comuna"
          toggleClasses="bg-extraLight"
          dropdownClasses="border-dark"
          isMultiple={false}
          disabled={selectedRegion.length == 0 ? true : false}
          errorMessage="Comuna requerida"
          error={errors?.communeName}
          required
        />
      </div>
      <div className="w-full">
        <InputElement
          label="Dirección"
          type="text"
          placeholder="Dirección"
          required
          errorMessage="Direccion requerida"
          error={errors?.addressName}
          value={address}
          onChange={handleAdressChange}
        />
      </div>
    </div>
  );
};

export default ServiceAddressComponent;
