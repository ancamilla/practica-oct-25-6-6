import { createContext, useContext, useState } from 'react';

// Crear el contexto
const UserContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useUser = () => useContext(UserContext);

// eslint-disable-next-line react/prop-types
export const UserProvider = ({ children }) => {
	const getUserFromLocalStorage = () => {
		const savedUser = localStorage.getItem('user');
		return savedUser ? JSON.parse(savedUser) : null;
	};

	const [user, setUser] = useState(getUserFromLocalStorage);

	const updateUser = (userData) => {
		setUser(userData);
		localStorage.setItem('user', JSON.stringify(userData));
	};

	const clearUser = () => {
		setUser(null);
		localStorage.removeItem('user');
	};

	return (
		<UserContext.Provider value={{ user, updateUser, clearUser }}>{children}</UserContext.Provider>
	);
};
