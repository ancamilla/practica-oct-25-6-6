const jwt = require('jsonwebtoken');

const generateToken = async (
  profileId,
  uid,
  name,
  lastName,
  email,
  role,
  status,
  profileImage,
  basicProfileComplete,
  onBoardingComplete
) => {
  return new Promise((resolve, reject) => {
    const payload = {
      profileId,
      uid,
      name,
      lastName,
      email,
      role,
      status,
      profileImage,
      basicProfileComplete,
      onBoardingComplete
    };
    jwt.sign(payload, process.env.SECRET_JWT, { expiresIn: '96h' }, (err, token) => {
      if (err) {
        console.log(err);
        reject(new Error('El token no pudo ser creado'));
      } else {
        resolve(token);
      }
    });
  });
};

const isValidToken = (requiredRoles) => async (req, res, next) => {
  try {
    const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
    if (!token) {
      return res.status(401).json({ ok: false, msg: 'Falta el token' });
    }
    const decoded = jwt.verify(token, process.env.SECRET_JWT);

    const hasPermission = requiredRoles.some((role) => decoded.role === role);
    if (!hasPermission) {
      return res.status(401).json({ ok: false, msg: 'Acceso no autorizado' });
    }
    req.userRole = decoded.role;
    next();
  } catch (error) {
    return res.status(401).json({ ok: false, msg: 'Token Inválido' });
  }
};

module.exports = { generateToken, isValidToken };
