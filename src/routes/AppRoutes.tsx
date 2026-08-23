import { Routes, Route } from "react-router-dom";
import { Suspense } from "react";
import { routes } from "./routeConfig";
import { componentMap } from "./componentMap";
import { layoutMap } from "./layoutMap";
import ProtectedRoute from "../components/ProtectedRoute";
import RoleRoute from "../components/RoleRoute";

export default function AppRoutes() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {routes.map((route, index) => {
          const Component = componentMap[route.element];
          const Layout = route.layout ? layoutMap[route.layout] : null;

          let element = <Component />;

          if (Layout) {
            element = (
              <Layout>
                {element}
              </Layout>
            );
          }

          if (!route.public) {
            element = (
              <ProtectedRoute>
                {route.roles ? (
                  <RoleRoute allowedRoles={route.roles}>
                    {element}
                  </RoleRoute>
                ) : (
                  element
                )}
              </ProtectedRoute>
            );
          }

          return <Route key={index} path={route.path} element={element} />;
        })}
      </Routes>
    </Suspense>
  );
}