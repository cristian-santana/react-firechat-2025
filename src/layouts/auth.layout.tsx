import { Navigate, Outlet } from "react-router";
import { useSigninCheck } from "reactfire";

const AuthLayout = () => {
  const { status, data: signInCheckResult } = useSigninCheck();

  // Mientras carga la verificación
  if (status === "loading") {
    return <div>Loading...</div>;
  }

  // Si el usuario está logueado, lo mandamos al panel admin
  if (signInCheckResult?.signedIn) {
    return <Navigate to="/admin" replace />;
  }

  // Si no está logueado, mostramos las rutas de autenticación (login, registro, etc.)
  return (
    <div className="flex flex-con items-center justify-center min-h-screen bg-gray-50">
      <div className="max-w-md w-full">
      <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
