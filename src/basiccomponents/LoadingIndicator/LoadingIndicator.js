import React from 'react';
import { bool } from 'prop-types';
import {
  Backdrop
} from '@mui/material';
import { makeStyles } from '@mui/styles'
import ProgressIndicator from '../ProgressIndicator';

const useStyles = makeStyles((theme) => ({
  loadingOverlay: {
    zIndex: theme.zIndex.drawer + 500,
    color: '#fff',
  },
}));

const LoadingIndicator = ({ show }) => {
  const classes = useStyles();

  if (!show) {
    return null;
  }

  return (
    <Backdrop
      className={classes.loadingOverlay}
      open={show}
      data-testid="loading-indicator"
    >
      <ProgressIndicator circlecolor="primary" />
    </Backdrop>
  );
};

LoadingIndicator.propTypes = {
  show: bool
};

export default LoadingIndicator;
