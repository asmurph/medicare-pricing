import React from 'react';
import MedpardContainer from '../../medpard/containers';
import constants from '../../config/constants';


const routesConfig = [
  {
    exact: true,
    path: constants.HOME_URL,
    component: () => (<MedpardContainer id="medpard" />)
  }
];

export default routesConfig;
