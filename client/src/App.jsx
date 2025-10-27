import AppRoutes from './routes/AppRoutes.jsx';
import { UserProvider } from './context/userContext.jsx';

const App = () => {
	return (
		<UserProvider>
			<AppRoutes />
		</UserProvider>
	);
};

export default App;
