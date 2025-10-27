const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

const arePasswordsEqual = (password1, password2) => {
    return password1 === password2;
}

const validateFormData = (input) => {
    if (typeof input === 'object' && input !== null) {
        for (const key in input) {
            if (input[key] === null || input[key] === undefined || input[key] === '') {
                return { valid: false, error: `${key} es requerido` };
            }
        }
    } else {
        if (input === null || input === undefined || input === '') {
            return { valid: false, error: `El valor es requerido` }
        }
    }
    return { valid : true } 
}

module.exports = {
    isValidEmail,
    arePasswordsEqual,
    validateFormData
};
