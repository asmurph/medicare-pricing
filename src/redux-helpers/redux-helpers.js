import isEmpty from 'lodash/isEmpty';
import {
  StatusCodes,
} from 'http-status-codes';
import Messages from '../common/messages_en'

const { alertMessages } = Messages

export const processError = (action) => {
  if (action.payload && action.payload.errors) {
    return action.payload.errors;
  }
  return action.error.message;
};

export const SET_ALERT_MESSAGE_TYPE = 'setAlertMessage';

const createSetAlertMessageAction = (sliceName, payload, setAlertMessage = SET_ALERT_MESSAGE_TYPE) => ({
  type: `${sliceName}/${setAlertMessage}`,
  payload
});

export const getAlertMessageSlice = (action) => (action.payload?.messageType ? {
  [action.payload.messageType]: {
    ...action.payload,
    message: action.payload.message,
    timestamp: Date.now(),
    headerText: action.payload.headerText
  }
} : {});

export const createMessagePayload = (messageType, message) => ({
  messageType,
  message
});

export const dispatchAlertMessage = ({
  thunkAPI,
  sliceName,
  apiData,
  successPayload,
  errPayload,
  setAlertMessage
}) => {
  let payload = null;
  if (!isEmpty(errPayload)) {
    payload = errPayload;
  } else if (isEmpty(apiData) && !successPayload) {
    payload = createMessagePayload('error', alertMessages.somethingWentWrong);
  } else if (!isEmpty(apiData)) {
    payload = !isEmpty(successPayload) ? successPayload : null;
  }

  thunkAPI.dispatch(
    createSetAlertMessageAction(sliceName, payload, setAlertMessage)
  );
};

export const thunkErrorHandler = ({
  thunkAPI, sliceName, err
}) => {
  const alertMessagePayload = {
    thunkAPI,
    sliceName,
  };

  const resStatusCode = err?.response?.status;
  const { errors } = err?.response?.data || {};

  if (resStatusCode >= StatusCodes.INTERNAL_SERVER_ERROR || resStatusCode === 0 || isEmpty(resStatusCode)) {
    dispatchAlertMessage({
      ...alertMessagePayload,
      errPayload: createMessagePayload('error', alertMessages.somethingWentWrong)
    });
    throw err;
  }

  if (resStatusCode === StatusCodes.BAD_REQUEST) {
    if (!isEmpty(errors)) {
      const translatedErrors = errors.map((error) => alertMessages[error]);
      dispatchAlertMessage({
        ...alertMessagePayload,
        errPayload: createMessagePayload('inlineError', translatedErrors)
      });
    }
  }

  if (resStatusCode === StatusCodes.NOT_FOUND) {
    dispatchAlertMessage({
      ...alertMessagePayload,
      errPayload: createMessagePayload('error', alertMessages.notAvailable)
    });
    throw err;
  }

  return thunkAPI.rejectWithValue(err?.response?.data);
};
