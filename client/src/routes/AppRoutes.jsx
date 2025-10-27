import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

//Publics
import PublicRoutes from './PublicRoutes';
import LandingView from '../pages/public/LandingView.jsx';
import LoginView from '../pages/auth/LoginView.jsx';
import RegisterView from '../pages/auth/RegisterView.jsx';
import OnboardingView from '../pages/auth/OnboardingView.jsx';
import RequirementsFinderView from '../pages/public/RequirementsFinderView.jsx';
import RequirementView from '../pages/public/RequirementView.jsx';

import ArtistsDirectoryView from '../pages/artist/ArtistsDirectoryView.jsx';

//Clients
import ClientDashboardView from '../pages/client/ClientDashboardView.jsx';
import ClientRoutes from './ClientRoutes.jsx';
import ClientNewRequirementView from '../pages/client/ClientNewRequirementView.jsx';
import ClientOwnRequirementsView from '../pages/client/ClientOwnRequirementsView.jsx';
import ClientMyPaymentsView from '../pages/client/ClientMyPaymentsView.jsx';
import ClientProfileView from '../pages/client/ClientProfileView.jsx';
import ClientEditProfileView from '../pages/client/ClientEditProfileView.jsx';
import ClientResumeTransactionView from '../pages/client/ClientResumeTransactionView.jsx';
import ClientSuccesfulPaymentView from '../pages/client/ClientSuccesfulPaymentView.jsx';
import ClientApplicantView from '../pages/client/ClientApplicantView.jsx';
import ClientMatchStagesView from '../pages/client/ClientMatchStagesView.jsx';
import ClientOwnMatchesView from '../pages/client/ClientOwnMatchesView.jsx';
import ClientTransactionConfirmView from '../pages/client/ClientTransactionConfirmView.jsx';
import ClientEditRequirementView from '../pages/client/ClientEditRequirementView.jsx';

//Artists
import ArtistRoutes from './ArtistRoutes.jsx';
import ArtistDashboardView from '../pages/artist/ArtistDashboardView.jsx';
import ArtistApplicationsView from '../pages/artist/ArtistApplicationsView.jsx';
import ArtistProfileView from '../pages/artist/ArtistProfileView.jsx';
import ArtistEditProfileView from '../pages/artist/ArtistEditProfileView.jsx';
import ArtistMatchStepsView from '../pages/artist/ArtistMatchStepsView.jsx';
import ArtistMatchesView from '../pages/artist/ArtistMatchesView.jsx';
import ArtistMyPaymentsView from '../pages/artist/ArtistMyPaymentsView.jsx';

//Admin
import AdminRoutes from './AdminRoutes.jsx';
import AdminDashboardView from '../pages/admin/AdminDashboardView.jsx';
import AdminUsersManagementView from '../pages/admin/AdminUsersManagementView.jsx';
import AdminMatchesView from '../pages/admin/AdminMatchesView.jsx';
import AdminArtAndServicesView from '../pages/admin/AdminArtAndServicesView.jsx';
import AdminGeneralStatisticsView from '../pages/admin/AdminGeneralStatisticsView.jsx';
import AdminCommissionsView from '../pages/admin/AdminCommissionsView.jsx';
import AdminCharacteristicsView from '../pages/admin/AdminCharacteristicsView.jsx';
import AdminUsersStatisticsView from '../pages/admin/AdminUsersStatisticsView.jsx';
import AdminMatchesStatisticsView from '../pages/admin/AdminMatchesStatisticsView.jsx';
import AdminRequirementStatisticsView from '../pages/admin/AdminRequirementStatisticsView.jsx';
import AdminInvitationView from '../pages/admin/AdminInvitationView.jsx';
import AdminTransactionView from '../pages/admin/AdminTransactionView.jsx';
import AdminTransactionStatisticsView from '../pages/admin/AdminTransactionStatisticsView.jsx';
import AdminMatchView from '../pages/admin/AdminMatchView.jsx';
import TermAndConditions from '../pages/public/TermAndConditions.jsx';
import AdminViewApplicantView from '../pages/admin/AdminViewApplicantView.jsx';
import AdminSingleRequirementView from '../pages/admin/AdminSingleRequirementView.jsx';
import PrivacyPolicyView from '../pages/public/PrivacyPolicyView.jsx';
import AdminArtistProfileView from '../pages/admin/AdminArtistProfileView.jsx';
import AdminClientProfileView from '../pages/admin/AdminClientProfileView.jsx';

const AppRoutes = () => {
  const googleClientId = import.meta.env.VITE_APP_GOOGLE_CLIENT_ID;

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <BrowserRouter>
        <ToastContainer position="bottom-right" autoClose={3000} />
        <Routes>
          <Route path="/" element={<LandingView />} />
          <Route path="/terms-and-conditions" element={<TermAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyView />} />
          <Route path="/requirements-finder" element={<RequirementsFinderView />} />
          <Route path="/view-requirement/:id" element={<RequirementView />} />
          <Route element={<PublicRoutes />}>
            <Route path="/login" element={<LoginView />} />
            <Route path="/register" element={<RegisterView />} />
            <Route path="/onboarding" element={<OnboardingView />} />
            <Route path="/admin-invitation/:email" element={<AdminInvitationView />} />
          </Route>

          <Route element={<ClientRoutes />}>
            <Route path="/dashboard" element={<ClientDashboardView />} />

            <Route path="/new/requirement" element={<ClientNewRequirementView />} />
            <Route
              path="/edit/requirement/:requirementId"
              element={<ClientEditRequirementView />}
            />
            <Route path="/own-requirements" element={<ClientOwnRequirementsView />} />
            <Route path="/own-matches" element={<ClientOwnMatchesView />} />
            <Route path="/my-payments" element={<ClientMyPaymentsView />} />
            <Route path="/my-profile" element={<ClientProfileView />} />
            <Route path="/edit-profile" element={<ClientEditProfileView />} />
            <Route
              path="/payment-confirm/:requirementId/:artistId/:clientId"
              element={<ClientTransactionConfirmView />}
            />

            <Route path="/view-applicant/:requirementId/:id" element={<ClientApplicantView />} />
            <Route
              path="/resume/:requirementId/:artistId"
              element={<ClientResumeTransactionView />}
            />
            <Route path="/successful-payment/:matchId" element={<ClientSuccesfulPaymentView />} />
            <Route path="/match-stages/:matchId" element={<ClientMatchStagesView />} />
            <Route path="/artist-directory" element={<ArtistsDirectoryView />} />
          </Route>

          <Route element={<ArtistRoutes />}>
            <Route path="/artist/dashboard" element={<ArtistDashboardView />} />
            <Route path="/artist/my-applications" element={<ArtistApplicationsView />} />
            <Route path="/artist/my-matches" element={<ArtistMatchesView />} />
            <Route path="/terms-and-conditions" element={<TermAndConditions />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyView />} />{' '}
            <Route path="/artist/my-profile" element={<ArtistProfileView />} />
            <Route path="/artist/edit-profile" element={<ArtistEditProfileView />} />
            <Route path="/artist/match-stages/:matchId" element={<ArtistMatchStepsView />} />
            <Route path="/artist/my-payments" element={<ArtistMyPaymentsView />} />
            <Route path="/artist/directory" element={<ArtistsDirectoryView />} />
          </Route>

          <Route element={<AdminRoutes />}>
            <Route path="/admin/dashboard" element={<AdminDashboardView />} />
            <Route path="/admin/match-stage/:matchId/:type" element={<AdminMatchView />} />
            <Route path="/admin/matches" element={<AdminMatchesView />} />
            <Route path="/admin/art-and-services/services" element={<AdminArtAndServicesView />} />
            <Route path="/admin/commissions" element={<AdminCommissionsView />} />
            <Route path="/admin/transaction/records" element={<AdminTransactionView />} />
            <Route
              path="/admin/view-requirement/:type/:id"
              element={<AdminSingleRequirementView />}
            />
            <Route path="/admin/view-artist/:uid" element={<AdminArtistProfileView />} />
            <Route path="/admin/view-client/:uid" element={<AdminClientProfileView />} />
            <Route
              path="/admin/view-applicant/:requirementId/:id"
              element={<AdminViewApplicantView />}
            />

            <Route
              path="/admin/transaction/statistics"
              element={<AdminTransactionStatisticsView />}
            />
            <Route
              path="/admin/art-and-services/characteristics"
              element={<AdminCharacteristicsView />}
            />

            <Route path="/admin/statistics" element={<AdminGeneralStatisticsView />} />
            <Route path="/admin/statistics/users" element={<AdminUsersStatisticsView />} />
            <Route path="/admin/statistics/matches" element={<AdminMatchesStatisticsView />} />
            <Route
              path="/admin/statistics/requirements"
              element={<AdminRequirementStatisticsView />}
            />

            <Route path="/admin/users" element={<AdminUsersManagementView />} />
            <Route path="/admin/users/admins" element={<AdminUsersManagementView />} />
            <Route path="/admin/users/clients" element={<AdminUsersManagementView />} />
            <Route path="/admin/users/artists" element={<AdminUsersManagementView />} />
          </Route>
          <Route path="/*" element={<Navigate to={'/'} />} />
        </Routes>
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
};

export default AppRoutes;
