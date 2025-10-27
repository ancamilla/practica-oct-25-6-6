import React, { useState, useEffect, useRef, useMemo } from 'react';
import ButtonElement from './Elements/ButtonElement.jsx';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';
import DropdownElement from './Elements/DropdownElement.jsx';
import FileUploadComponent from './FileUploadComponent.jsx';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/es';
import { axiosResponse } from '../helpers/responses.js';
import { toast } from 'react-toastify';

dayjs.extend(localizedFormat);
dayjs.locale('es');

const TablePendingComponent = ({
  onUploadSuccess,
  columns = [],
  rows = [],
  rowsPerPage = 5,
  options = false,
  advanced = false,
  pagination = false,
  searchColumns = [],
  modalBtnMsg = 'show modal',
  advancedBtn = false,
  singleOptionFunction = () => {
    console.log('Agregar una accion');
  },
  showModal = () => {
    console.log('Agregar una accion');
  },

  optionMsg = 'Opciones',
  singleOption = false
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [setOptionsDropdownOpen] = useState(false); // Controlar si el dropdown está abierto
  const [sortedColumn, setSortedColumn] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [files, setFiles] = useState([]);

  // Estado para manejar si el dropdown de cada fila está abierto
  const [dropdownStates, setDropdownStates] = useState({});

  const [expandedRows, setExpandedRows] = useState({});

  const navigate = useNavigate();

  const toggleRow = (id) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const dropdownRef = useRef(null);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setOptionsDropdownOpen(null);
    }
  };

  const handleOnChangeFiles = (newFiles) => {
    setFiles(newFiles);
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSort = (column) => {
    if (sortedColumn === column) {
      setSortOrder((prevOrder) => (prevOrder === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortedColumn(column);
      setSortOrder('asc');
    }
  };

  const filteredAndSortedRows = useMemo(() => {
    let result = [...rows];

    // Filtrado por texto de búsqueda
    if (searchQuery) {
      result = result.filter((row) => {
        if (searchColumns.length > 0) {
          return searchColumns.some((column) =>
            String(row[column] || '')
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
          );
        }
        return Object.values(row).some((value) =>
          String(value || '')
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        );
      });
    }

    // Ordenamiento
    if (sortedColumn) {
      result.sort((a, b) => {
        if (a[sortedColumn] < b[sortedColumn]) return sortOrder === 'asc' ? -1 : 1;
        if (a[sortedColumn] > b[sortedColumn]) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [rows, searchQuery, searchColumns, sortedColumn, sortOrder]);

  // Paginación
  const totalPages = Math.ceil(filteredAndSortedRows.length / rowsPerPage);
  const paginatedRows = filteredAndSortedRows.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Cambiar página
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const uploadVoucher = async (id) => {
    setLoading(true);

    if (!files || files.length == 0) {
      toast.error('Falta el comprobante', { position: 'bottom-right' });
      setLoading(false);

      return;
    }

    try {
      const body = {
        files,
        matchId: id
      };
      const { error, data, msg } = await axiosResponse({
        url: '/requirements/upload-artist-voucher',
        method: 'put',
        body
      });
      if (!error) {
        onUploadSuccess();
      } else {
        console.error(msg);
      }
    } catch (error) {
      console.error('Error al obtener artes y servicios:', error);
    }
    setLoading(false);
  };

  return (
    <div className="relative rounded-t-lg shadow-lg overflow-visible">
      {/* Barra avanzada */}
      {advanced && (
        <div className="flex flex-wrap justify-between items-center p-4 bg-white rounded-t-lg shadow-lg gap-4">
          {/* Buscador */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar"
            className="w-full sm:max-w-sm px-4 py-2 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {advancedBtn && (
            <div className="mt-4">
              <ButtonElement text={modalBtnMsg} size="s" onClick={showModal} />
            </div>
          )}
        </div>
      )}

      {/* Contenido (Tabla o tarjetas) */}
      <div className="mt-1 shadow-lg">
        {/* Vista de tabla en desktop */}
        <div className="hidden sm:block ">
          <table className="w-full text-sm text-left rtl:text-right ">
            <thead className="text-xs text-dark uppercase bg-white">
              <tr>
                {columns.map((col, index) => (
                  <th
                    key={index}
                    onClick={() => col.sortable && handleSort(col.accessor)}
                    className={`relative px-6 py-3 whitespace-nowrap ${
                      col.sortable ? 'cursor-pointer' : ''
                    } ${col.align === 'left' ? 'text-left' : ''} ${
                      col.align === 'right' ? 'text-right' : ''
                    }${col.align === 'center' ? 'text-center' : ''}`}
                  >
                    {col.header}
                    {sortedColumn === col.accessor && (
                      <span className="absolute top-1/4">
                        {sortOrder === 'asc' ? (
                          <MdOutlineKeyboardArrowUp size={20} />
                        ) : (
                          <MdOutlineKeyboardArrowDown size={20} />
                        )}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedRows.map((row, rowIndex) => (
                <React.Fragment>
                  <tr key={rowIndex} className="bg-white text-dark">
                    {columns.map((col, colIndex) =>
                      col.accessor !== 'actions' ? (
                        <td
                          key={colIndex}
                          className={`px-6 py-4 ${col.align === 'left' ? 'text-left' : ''} ${
                            col.align === 'right' ? 'text-right' : ''
                          } ${col.align === 'center' ? 'text-center' : ''}`}
                        >
                          {row[col.accessor]}
                        </td>
                      ) : (
                        <td className="w-4">
                          <div className="flex justify-center items-center">
                            <button onClick={() => toggleRow(row.id)}>
                              {expandedRows[row.id] ? (
                                <MdOutlineKeyboardArrowUp size={20} />
                              ) : (
                                <MdOutlineKeyboardArrowDown size={20} />
                              )}
                            </button>
                          </div>
                        </td>
                      )
                    )}
                  </tr>
                  {expandedRows[row.id] && (
                    <tr>
                      <td colSpan={5} className="p-4">
                        <div className="grid grid-cols-4">
                          <div className="flex gap-2 flex-col">
                            <strong>Información del artista:</strong>
                            <span>Nombre: {row.artistName}</span>
                            <span>Email: {row.artistEmail}</span>
                          </div>
                          <div className="flex gap-2 flex-col ">
                            <strong>Información bancaria:</strong>
                            <span>Titular: {row.accountHolder}</span>
                            <span>Rut: {row.bankRut}</span>
                            <span>Banco: {row.bank}</span>
                            <span>Tipo de Cuenta: {row.typeAccount}</span>
                            <span>N° Cuenta: {row.accountNumber}</span>
                          </div>
                          {row?.voucher.length > 0 ? (
                            <div
                              onClick={() => {
                                const fileUrl = row?.voucher[0]?.files[0]?.data;
                                if (fileUrl) {
                                  const link = document.createElement('a');
                                  link.href = fileUrl;
                                  link.setAttribute('download', 'comprobante.pdf'); // Cambia el nombre del archivo si es necesario
                                  document.body.appendChild(link);
                                  link.click();
                                  document.body.removeChild(link);
                                } else {
                                  console.warn('No hay URL de archivo disponible');
                                }
                              }}
                              className="w-full h-full px-12 py-6"
                            >
                              <div className="hover:bg-magenta hover:text-light text-center text-magenta text-xl font-bold w-full h-full border-dashed rounded flex justify-center items-center cursor-pointer border border-magenta ">
                                <p>Descargar comprobante</p>
                              </div>
                            </div>
                          ) : (
                            <div className="p-1">
                              <FileUploadComponent
                                label="Cargar comprobante de pago"
                                multiple={false}
                                required
                                onChange={handleOnChangeFiles}
                                allowedFileTypes={['image/png', 'image/jpeg', 'image/jpg']}
                                readedFiles={files}
                              />
                            </div>
                          )}

                          <div className="flex justify-center items-end flex-col gap-2">
                            <ButtonElement
                              text="Ver Requerimiento"
                              variant="magentaOutline"
                              size="s"
                              onClick={() =>
                                navigate(`/admin/view-requirement/2/${row.requirementId}`)
                              }
                            />
                            {row?.voucher.length == 0 && (
                              <ButtonElement
                                text="Confirmar el Pago"
                                size="s"
                                disabled={loading}
                                onClick={() => uploadVoucher(row.matchId)}
                              />
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Paginación */}
      {pagination && totalPages > 1 && (
        <div className="mt-1 shadow-md pt-4 px-6 pb-4 flex flex-wrap rounded-b-lg justify-between items-center gap-4 bg-white">
          {/* Mostrando resultados */}
          <div className="text-sm text-dark ">
            Mostrando {(currentPage - 1) * rowsPerPage + 1} a{' '}
            {Math.min(currentPage * rowsPerPage, rows?.length)} de {rows?.length} resultados
          </div>

          {/* Navegación */}
          <nav aria-label="Page navigation example" className="w-full sm:w-auto">
            <ul className="flex justify-center sm:justify-start items-center -space-x-px text-sm">
              <li>
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-1 text-primary bg-white border border-medium rounded-s-lg ${
                    currentPage === 1 ? 'opacity-50' : 'hover:bg-light'
                  }`}
                >
                  Anterior
                </button>
              </li>

              {Array.from({ length: totalPages }).map((_, index) => (
                <li key={index}>
                  <button
                    onClick={() => handlePageChange(index + 1)}
                    className={`px-3 py-1 ${
                      currentPage === index + 1
                        ? 'text-white bg-primary'
                        : 'text-primary bg-white hover:bg-light'
                    } border border-medium`}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}

              <li>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1 text-primary bg-white border border-medium rounded-e-lg ${
                    currentPage === totalPages ? 'opacity-50' : 'hover:bg-light'
                  }`}
                >
                  Siguiente
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
};

export default TablePendingComponent;
