import React, { useEffect } from 'react';
import {
  Routes,
  Route,
  Navigate
} from 'react-router';
import routesConfig from './routesConfig';
import { PageNotFound } from '../../basiccomponents';
import constants from '../../config/constants';

const {
  HOME_URL
} = constants


const renderRoutes = ({
  routes = [],
}) => routes.map((route, index) => {
  const Component = route.component;
  return (
    <Route
      key={index}
      path={route.path}
      element={<Component />}
    />
  );
});

  function AppRoutes() {
    return (
      <Routes>
        <Route path="/" element={<Navigate to={HOME_URL} />} />
        {renderRoutes({routes:routesConfig})}
        <Route path="*" element={<PageNotFound homeUrl={HOME_URL} />} />
      </Routes>
    );
  }
  

export default AppRoutes;