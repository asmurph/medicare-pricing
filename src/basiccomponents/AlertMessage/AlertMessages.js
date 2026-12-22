import React, { useState, useEffect, memo } from 'react';
import { any } from 'prop-types';
import isEmpty from 'lodash/isEmpty';
import isEqual from 'lodash/isEqual';
import AlertlMessage from './AlertMessage';

function AlertMessages({
  info,
  error,
  warning,
  success
}) {
  const [alertMessage, setAlertMessage] = useState(false);
  const [alertMessageType, setAlertMessageType] = useState('');

  useEffect(() => {
    if (!isEmpty(error?.message)) {
      setAlertMessage(error?.message);
      setAlertMessageType('error');
    }
  }, [error]);

  useEffect(() => {
    if (!isEmpty(info?.message)) {
      setAlertMessage(info?.message);
      setAlertMessageType('info');
    }
  }, [info]);

  useEffect(() => {
    if (!isEmpty(warning?.message)) {
      setAlertMessage(warning?.message);
      setAlertMessageType('warning');
    }
  }, [warning]);

  useEffect(() => {
    if (!isEmpty(success?.message)) {
      setAlertMessage(success?.message);
      setAlertMessageType('success');
    }
  }, [success]);

  return (
    <div>
      {alertMessage ? (
        <AlertlMessage
          open={!!alertMessage}
          type={alertMessageType}
          content={alertMessage}
          onClose={(event, reason) => {
            if (reason === 'clickaway') {
              return;
            }
            setAlertMessage(false);
          }}
        />
      ) : null}
    </div>
  );
}

AlertMessages.propTypes = {
  info: any,
  warning: any,
  error: any,
  success: any
};

const isAlertMessageEqual = (
  prevProps,
  nextProps
) => isEqual(prevProps, nextProps);

export default memo(AlertMessages, isAlertMessageEqual);
