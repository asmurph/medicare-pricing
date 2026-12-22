import * as AxiosLogger from 'axios-logger';
import axios from 'axios';
import { envConfig } from '../config/env/envConfig';
import { v4 as uuidv4 } from 'uuid';
import { isEmpty } from 'lodash';

let axiosInstance = null;

const {
  SERVICES_BASE_URL,
  AXIOS_TIMEOUT,
  NODE_ENV
} = envConfig;

const requestInterceptor = (request) => {
  if (NODE_ENV === 'development') {
    return AxiosLogger.requestLogger(request);
  }
  return request;
};

const requestErrorInterceptor = (error) => {
  if (NODE_ENV === 'development') {
    return AxiosLogger.errorLogger(error);
  }
  return Promise.reject(error);
};

const responseInterceptor = (response) => {
  if (NODE_ENV === 'development') {
    return AxiosLogger.responseLogger(response);
  }
  return response;
};

const responseErrorInterceptor = (err) => {
  if (NODE_ENV === 'development') {
    AxiosLogger.errorLogger(err);
  }
  return Promise.reject(err);
};


const axiosClient = () => {
  AxiosLogger.setGlobalConfig({
    headers: true,
    prefixText: 'Services',
  });

  if (!axiosInstance) {
    axiosInstance = axios.create({
      baseURL: SERVICES_BASE_URL,
      timeout: AXIOS_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'Cache-Control': 'no-cache',
      }
    });

    axiosInstance.interceptors.request.use(requestInterceptor, requestErrorInterceptor);
    axiosInstance.interceptors.response.use(responseInterceptor, responseErrorInterceptor);
  }

  return axiosInstance;
};

export default axiosClient;
