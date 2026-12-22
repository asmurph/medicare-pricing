import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger';
import createRootReducer from './root-reducer';
import { envConfig } from '../config/env/envConfig';
const {
  NODE_ENV,
} = envConfig;

const isProduction = NODE_ENV === 'production';

const nonProdMiddleware = (getDefaultMiddleware) => getDefaultMiddleware().concat(logger);
const prodMiddleware = (getDefaultMiddleware) => getDefaultMiddleware();

const store = configureStore({
  reducer: createRootReducer(),
  middleware: !isProduction ? nonProdMiddleware : prodMiddleware,
  devTools: !isProduction
});

if (!isProduction && module.hot) {
  // Enable Webpack hot module replacement for reducers
  module.hot.accept('./root-reducer', () => {
    const createNextRootReducer = require('./root-reducer').default;
    store.replaceReducer(createNextRootReducer());
  });
}

export {
  store
};
