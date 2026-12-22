import React from 'react';
import {
  oneOfType, arrayOf, string
} from 'prop-types';
import { Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { v4 as uuidv4 } from 'uuid';
import Alert from '../Alert';

const useStyles = makeStyles((theme) => ({
  error: {
    background: '#FFF',
    color: '#2B2C36',
    alignItems: 'center',
    marginTop: '12px',
    [theme.breakpoints.down('md')]: {
      marginTop: '10px',
    },
    border: '1px solid #EB1405',
    '& .MuiSvgIcon-root': {
      color: '#EB1405'
    }
  }
}));

function ErrorMessage({ errors, headerText }) {
  const classes = useStyles();
  return (
    <Alert
      severity="error"
      dataTestid="inline-error-message"
      variant="filled"
      classes={{
        filledError: classes.error,
      }}
    >
      {headerText ? <Typography variant="body2" className={classes.label}>{headerText}</Typography> : null }
      {Array.isArray(errors)
        ? errors.map((err) => (
          <Typography
            variant="body2"
            key={`err-msg-${uuidv4()}`}
            component="li"
            className={classes.label}
          >
            {err}
          </Typography>
        )) : errors}
    </Alert>
  );
}

ErrorMessage.propTypes = {
  errors: oneOfType([
    arrayOf(string),
    string
  ]).isRequired,
  headerText: string
};

export default ErrorMessage;
