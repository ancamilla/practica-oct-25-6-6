import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { verifyUserLogin } from '../services/AuthServices.js';

const ArtistRoutes = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const { isAuth, roleId, onBoardingComplete, acceptInitialModal } = verifyUserLogin();

  useEffect(() => {
    let isValidUser = roleId == 3;

    if (!isAuth || !isValidUser) {
      navigate('/login', { replace: true });
    } else if (isAuth && !roleId && !onBoardingComplete) {
      navigate('/onboarding', { replace: true });
    } else if (!acceptInitialModal) {
      navigate('/artist/dashboard', { replace: true });
    }

    setLoading(false);
  }, [isAuth, roleId, onBoardingComplete, acceptInitialModal, navigate]);

  if (loading) return null;

  return <Outlet />;
};

export default ArtistRoutes;
