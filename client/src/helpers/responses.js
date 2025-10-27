import api from '../config/axiosconfig.js';

export const axiosResponse = async ({ url, method = 'get', body = null, tokeAuth = false }) => {
  try {
    const config = {
      url,
      method
    };

    if (method.toLowerCase() !== 'get' && body) {
      config.data = body;
    }
    const res = await api(config);

    if (!res.data.error) {
      return { error: false, data: res.data.data, msg: res.data.msg || 'Operación exitosa' };
    }
    return { error: true, data: null, msg: res.data.msg || 'Error desconocido' };
  } catch (error) {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';

        return {
          error: true,
          data: null,
          msg: 'Sesión expirada. Por favor inicia sesión nuevamente.'
        };
      }

      // ⚠️ Otros errores
      return {
        error: true,
        data: null,
        msg: error.response.data?.msg || 'Error del servidor'
      };
    }

    // ❌ Error sin respuesta del servidor (timeout, red, etc.)
    return {
      error: true,
      data: null,
      msg: 'No se pudo conectar con el servidor'
    };
  }
};
