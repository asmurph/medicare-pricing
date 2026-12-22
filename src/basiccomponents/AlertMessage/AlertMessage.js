import React from 'react';
import {
  oneOf, oneOfType, arrayOf, string, bool, func,
} from 'prop-types';
import { Slide } from '@mui/material';
import { makeStyles } from '@mui/styles';
import Alert from '../Alert/Alert';
import Snackbar from '../Snackbar'

const useStyles = makeStyles((theme) => {
  return ({
    anchorOriginTopRight: {
      top: 115
    },
    success: theme.alert.success,
    info: theme.alert.info,
    warning: theme.alert.warning,
    error: theme.alert.error,
  })
});

const transitionProps = {
  transitionDuration: 200,
  autoHideDuration: 3000
};

const errorTransitionProps = {
  transitionDuration: 200,
  autoHideDuration: 5000
};

function AlertMessage({
  type,
  content,
  open,
  onClose,
}) {
  const classes = useStyles();
  const autoHideProps = (type !== 'error') ? transitionProps : errorTransitionProps;

  return (
    <Snackbar
      dataTestid="alert-message"
      open={open}
      transitionComponent={(props) => <Slide {...props} direction="left" />}
      onClose={onClose}
      classes={{
        anchorOriginTopRight: classes.anchorOriginTopRight
      }}
      {...autoHideProps}
    >
      <Alert
        onCloseHandler={onClose}
        severity={type}
        variant="filled"
        classes={{
          filledSuccess: classes.success,
          filledInfo: classes.info,
          filledWarning: classes.warning,
          filledError: classes.error,
        }}
      >
        {content}
      </Alert>
    </Snackbar>
  );
}

AlertMessage.propTypes = {
  type: oneOf(['error', 'warning', 'info', 'success']).isRequired,
  content: oneOfType([
    arrayOf(string),
    string
  ]),
  open: bool,
  onClose: func
};

export default AlertMessage;
