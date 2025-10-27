import CarouselComponent from '../CarouselComponent.jsx';
import ServiceSectionDivider from '../Client/NewRequeriment/ServiceSectionDivider.jsx';
import LabelElement from '../Elements/LabelElement.jsx';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';

dayjs.extend(localizedFormat);
dayjs.locale('es');

/* eslint-disable react/prop-types */
const InfoRequirementComponent = ({ requerimentData = {} }) => {
  const {
    name,
    requirementCharacteristics = [],
    description,
    budget,
    considerations,
    files = [],
    loading,
    service,
    communeName,
    regionName,
    estimatedTime,
    awardDate
  } = requerimentData;

  if (!loading)
    return (
      <div className="w-full grid grid-cols-3 gap-4">
        <div className="col-span-2 flex flex-col gap-4 w-full">
          {/* Informacion basica */}
          <div className="w-full flex justify-between gap-4">
            <div className="bg-white p-4 rounded-md shadow-lg flex flex-col gap-2 w-full">
              <ServiceSectionDivider title="información básica" />
              <div className="flex flex-col gap-2 ">
                <LabelElement label="Nombre del requerimiento" text={name} textSize="text-2xl" />
                <LabelElement label="Nombre del servicio" text={service} textSize="text-xl" />
                <LabelElement
                  label="Descripción del requerimiento"
                  text={description}
                  textSize="text-xl"
                />
              </div>
            </div>
            {/* Informacion basica */}
            <div className="bg-white p-4 rounded-md shadow-lg flex flex-col gap-2 w-full">
              <ServiceSectionDivider title="información del servicio" />
              <div className="flex flex-col gap-2">
                <div>
                  <p className=" tracking-wider">características del servicio:</p>
                  <ul>
                    {requirementCharacteristics.map((item) => (
                      <li className="flex items-center gap-2" key={item.characteristic.id}>
                        <div className="w-2 h-2 bg-medium rounded-full" />
                        <p className="font-semibold text-xl">
                          {item.characteristic.name}: {item?.response.replace(/[{}"]/g, '')}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-between gap-4">
            <div className="bg-white p-4 rounded-md shadow-lg flex flex-col gap-2 w-full">
              {/*Presupuesto */}
              <ServiceSectionDivider title="Presupuesto" />
              <div className="flex flex-col">
                <LabelElement
                  label="Presupuesto"
                  textSize="text-xl"
                  text={`$${budget && budget.toLocaleString('es-CL')} CLP`}
                />
              </div>
            </div>

            {/* Lugar de ejecucion */}
            <div className="bg-white p-4 rounded-md shadow-lg flex flex-col gap-2 w-full">
              <ServiceSectionDivider title="Lugar de ejecución" />
              <div className="flex flex-col">
                <LabelElement
                  label="Región y comuna"
                  textSize="text-xl"
                  text={`${regionName}, ${communeName}`}
                />
              </div>
            </div>
          </div>
          <div className="w-full flex justify-between gap-4">
            {/* Fechas del requerimiento */}
            <div className="bg-white p-4 rounded-md shadow-lg flex flex-col gap-2 w-full">
              <ServiceSectionDivider title="Fechas del requerimiento" />
              <div className="flex flex-col gap-2 mt-2">
                <LabelElement
                  label="Fecha de adjudicación"
                  textSize="text-xl"
                  text={dayjs(awardDate).locale('es').format('D [de] MMMM [de] YYYY')}
                  tooltip="	Esta es la fecha estimada en que nuestro cliente cerrará el proceso de postulación y
							hará match con el artista elegido"
                />
                <LabelElement
                  label="Plazo estimado de ejecución"
                  textSize="text-xl"
                  text={`${estimatedTime} semanas`}
                />
              </div>
            </div>
            {/* Consideraciones */}
            <div className="bg-white p-4 rounded-md shadow-lg flex flex-col gap-2 w-full">
              <ServiceSectionDivider title="Consideraciones" />
              <div className="flex flex-col gap-4 mt-2">
                <LabelElement label="Consideraciones" textSize="text-xl" text={considerations} />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full col-span-1 h-full">
          <CarouselComponent images={files} />
        </div>
      </div>
    );
};

export default InfoRequirementComponent;
