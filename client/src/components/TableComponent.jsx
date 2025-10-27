/* eslint-disable react/prop-types */
import { useState, useEffect, useRef, useMemo } from 'react';
import ButtonElement from './Elements/ButtonElement.jsx';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';
import DropdownElement from './Elements/DropdownElement.jsx';

const TableComponent = ({
  columns = [],
  rows = [],
  rowsPerPage = 4,
  options = false,
  advanced = false,
  pagination = false,
  searchColumns = [],
  noOptions = false,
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
  const [currentPage, setCurrentPage] = useState(1);

  const dropdownRef = useRef(null);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setOptionsDropdownOpen(null);
    }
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
            className="w-full sm:max-w-sm px-4 py-2 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-magebg-magenta"
          />
          {advancedBtn && (
            <div className="mt-4">
              <ButtonElement text={modalBtnMsg} variant="green" size="s" onClick={showModal} />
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
                    className={`relative px-6 py-3 ${col.sortable ? 'cursor-pointer' : ''} ${
                      col.align === 'left' ? 'text-left' : ''
                    } ${col.align === 'right' ? 'text-right' : ''}${
                      col.align === 'center' ? 'text-center' : ''
                    }`}
                    style={col.accessor === 'id' ? { width: '2rem', textAlign: 'center' } : {}}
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
              {rows.length === 0 && (
                <tr className="bg-white text-dark">
                  <td colSpan={columns.length} className="text-center py-4">
                    <div className="text-dark">No se encontraron resultados</div>
                  </td>
                </tr>
              )}

              {rows.length > 0 &&
                paginatedRows.map((row, rowIndex) => (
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
                      ) : null
                    )}
                    {!noOptions &&
                      (options && !singleOption ? (
                        <td className="px-6 py-4 text-right">
                          {!row?.noAction ? (
                            <DropdownElement
                              text="Opciones"
                              size="s"
                              options={columns
                                .find((col) => col.accessor === 'actions')
                                ?.buttons.map((buttonName, buttonIndex) => ({
                                  name: buttonName,
                                  action: () => row.actions[buttonIndex](row),
                                  icon: buttonName.includes('Editar')
                                    ? 'edit'
                                    : buttonName.includes('Eliminar')
                                    ? 'delete'
                                    : buttonName.includes('Ver')
                                    ? 'view'
                                    : null
                                }))}
                            />
                          ) : (
                            '-'
                          )}
                        </td>
                      ) : (
                        <td className="px-6 py-4 text-right">
                          {/* Quiero obtener y enviar el id */}
                          <ButtonElement
                            text={optionMsg}
                            size="s"
                            onClick={() => singleOptionFunction(row.id)}
                          />
                        </td>
                      ))}

                    {}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Vista en tarjetas para mobile */}
        <div className="sm:hidden grid grid-cols-1 gap-4">
          {rows.length === 0 && (
            <div className="text-center text-dark">No se encontraron resultados</div>
          )}

          {rows.length > 0 &&
            paginatedRows.map((row, rowIndex) => (
              <div key={rowIndex} className="bg-white rounded-lg shadow-md p-4 flex flex-col gap-2">
                {columns.map(
                  (col, colIndex) =>
                    col.accessor !== 'actions' && (
                      <div key={colIndex} className="flex justify-between text-sm text-dark">
                        <span className="font-medium">{col.header}:</span>
                        <span>{row[col.accessor]}</span>
                      </div>
                    )
                )}

                {/* Acciones */}
                {options && !singleOption ? (
                  <div className="mt-4">
                    <DropdownElement
                      text={optionMsg}
                      size="s"
                      options={columns
                        .find((col) => col.accessor === 'actions')
                        ?.buttons.map((buttonName, buttonIndex) => ({
                          name: buttonName,
                          action: () => row.actions[buttonIndex](row),
                          icon: buttonName.includes('Editar')
                            ? 'edit'
                            : buttonName.includes('Eliminar')
                            ? 'delete'
                            : null
                        }))}
                    />
                  </div>
                ) : (
                  <div className="mt-4">
                    <ButtonElement
                      text={optionMsg}
                      size="s"
                      onClick={() => singleOptionFunction(row.id)}
                    />
                  </div>
                )}
              </div>
            ))}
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
                  className={`px-3 py-1 text-magebg-magenta bg-white border border-magenta rounded-s-lg ${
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
                        ? 'text-white bg-magenta'
                        : 'text-magebg-magenta bg-white hover:bg-light'
                    } border border-magenta`}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}

              <li>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1 text-magebg-magenta bg-white border border-magenta rounded-e-lg ${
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

export default TableComponent;
