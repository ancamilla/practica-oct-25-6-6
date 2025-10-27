const validateEmail = (email) => {
    const expresion = /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;
    
    return expresion.test(email);
}

const validateRut = (rut) => {
    rut = rut.replace(/\./g,'').replace(/\-/g,'').toUpperCase();
    
    if (rut.length < 2) return false;
    
    var rutCompleto = rut.slice(0, -1);
    var digitoVerificador = rut.slice(-1);
    
    if (!/^[0-9]+$/g.test(rutCompleto)) return false;
    
    var suma = 0;
    var multiplicador = 2;
    
    for (var i = rutCompleto.length - 1; i >= 0; i--) {
        suma += parseInt(rutCompleto[i]) * multiplicador;
        multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
    }
    
    var resto = suma % 11;
    var dvEsperado = 11 - resto;
    
    if (dvEsperado === 11) {
        dvEsperado = '0';
    } else if (dvEsperado === 10) {
        dvEsperado = 'K';
    } else {
        dvEsperado = dvEsperado.toString();
    }
    
    return dvEsperado === digitoVerificador;
}

const validatePhone = (phone) => {
    phone = phone.replace(/["\s]/g, '');
    var expresion = /^\+569\d{8}$/;
    return expresion.test(phone);
}

module.exports = { validateEmail, validateRut, validatePhone };