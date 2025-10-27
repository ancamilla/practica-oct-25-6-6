/* eslint-disable react/prop-types */
// src/layouts/AuthLayout.jsx

const AuthLayout = ({ children }) => {
	return (
		<div className="h-screen w-screen bg-extraLight">
			<div className="w-full h-full flex justify-center items-center">{children}</div>
		</div>
	);
};

export default AuthLayout;
