import { Navigate, Outlet } from "react-router";
import { useSigninCheck } from "reactfire";

const AdminLayout = () => {
  const { status, data: signInCheckResult } = useSigninCheck();

  // Muestra pantalla de carga mientras verifica el estado
  if (status === "loading") {
    return <div>Loading...</div>;
  }

  // Si no hay usuario autenticado, redirige al login
  if (!signInCheckResult?.signedIn) {
    return <Navigate to="/auth/login" replace />;
  }

  // Si está autenticado, muestra el contenido
  return (
    <div>
      <Outlet />
    </div>
  );
};

export default AdminLayout;
