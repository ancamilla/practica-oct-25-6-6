// import { jwtDecode } from 'jwt-decode';
import {
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  TwitterAuthProvider
} from 'firebase/auth';
import { auth } from '../../firebaseConfig.js';

const verifyUserLogin = () => {
  const verification = {
    isAuth: false,
    roleId: null,
    onBoardingComplete: false
  };

  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    verification.isAuth = false;
    verification.roleId = null;
    verification.onBoardingComplete = false;
    verification.acceptInitialModal = false;
    return verification;
  } else {
    verification.isAuth = true;
    verification.roleId = user.roleId;
    verification.acceptInitialModal = user.acceptInitialModal;
    return verification;
  }
};

const signInWithProvider = async (providerType) => {
  let provider;

  if (providerType === 'google') provider = new GoogleAuthProvider();
  if (providerType === 'facebook') provider = new FacebookAuthProvider();
  if (providerType === 'twitter') provider = new TwitterAuthProvider();

  provider.setCustomParameters({
    prompt: 'select_account'
  });

  try {
    const result = await signInWithPopup(auth, provider);

    // Información del usuario
    const user = result.user;

    const userData = {
      name: user.providerData[0].displayName,
      uid: user.providerData[0].uid
    };
    return { userData, successLogin: true };
  } catch (error) {
    console.log(error);
    return { userData: null, successLogin: false };
  }
};
const signInInvitationAdmin = async (providerType) => {
  let provider;

  if (providerType === 'google') provider = new GoogleAuthProvider();
  if (providerType === 'facebook') provider = new FacebookAuthProvider();
  if (providerType === 'twitter') provider = new TwitterAuthProvider();

  provider.setCustomParameters({
    prompt: 'select_account'
  });

  try {
    const result = await signInWithPopup(auth, provider);

    // Información del usuario
    const user = result.user;

    const userData = {
      name: user.providerData[0].displayName,
      uid: user.providerData[0].uid
    };
    return { userData, successLogin: true, googleEmail: user?.email };
  } catch (error) {
    console.log(error);
    return { userData: null, successLogin: false };
  }
};

const handleGoogleLogin = async (response) => {
  if (response) {
    const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: {
        Authorization: `Bearer ${response.access_token}`
      }
    });
    const userDetails = await userInfo.json();

    const userData = {
      name: userDetails.given_name,
      lastName: userDetails.family_name,
      email: userDetails.email,
      profileImage: userDetails.picture,
      token: null
    };

    return { userData, successLogin: true };
  }
  return { userData: null, successLogin: false };
};

const handleGoogleRegister = async (response) => {
  if (response) {
    const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: {
        Authorization: `Bearer ${response.access_token}`
      }
    });
    const userDetails = await userInfo.json();

    const userData = {
      name: userDetails.given_name,
      lastName: userDetails.family_name,
      email: userDetails.email,
      image: userDetails.picture,
      roleId: adminEmails.includes(userDetails.email) ? 1 : 2
    };

    return { userData, successLogin: true };
  }
  return { userData: null, successLogin: false };
};

export {
  verifyUserLogin,
  handleGoogleLogin,
  handleGoogleRegister,
  signInWithProvider,
  signInInvitationAdmin
};
