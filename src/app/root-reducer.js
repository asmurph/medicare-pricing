import { combineReducers } from '@reduxjs/toolkit';
import appReducers from './reducer-config';

const createRootReducer = () => combineReducers({
  ...appReducers
});

export default createRootReducer;
