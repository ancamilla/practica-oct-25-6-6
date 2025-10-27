/* eslint-disable react/prop-types */
import AdminSidebarComponent from '../components/Sidebar/AdminSidebarComponent.jsx';
import { useUser } from '../context/userContext.jsx';
import AdminNavbarComponent from '../components/Navbar/AdminNavbarComponent.jsx';
import ArtistNavbarComponent from '../components/Navbar/ArtistNavbarComponent.jsx';
import PublicNavbarComponent from '../components/Navbar/PublicNavbarComponent.jsx';
import ClientNavbarComponent from '../components/Navbar/ClientNavbarComponent.jsx';
import { useLocation } from 'react-router-dom';

const MainLayout = ({ children }) => {
  const { user } = useUser();
  const location = useLocation();


  return (
    <div className="min-h-screen bg-extraLight">
      {!user && <PublicNavbarComponent />}
      {user?.roleId == 1 && <AdminSidebarComponent />}
      {user?.roleId == 2 && <ClientNavbarComponent />}
      {user?.roleId == 1 && <AdminNavbarComponent />}
      {user?.roleId == 3 && <ArtistNavbarComponent />}
      {/* {user?.roleId == 2 && <ClientSidebarComponent />}
			{user?.roleId == 3 && <ArtistSidebarComponent />} */}

      <div className={`${user?.roleId == 1 ? 'sm:ml-64' : ''} p-4 `}>
        <div className={`${location.pathname.includes('view-requirement') && 'ml-8'} p-4 mt-14 `}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
