import React from 'react';
import { create } from 'jss';
import { Provider } from 'react-redux';
import {
  BrowserRouter as Router,
} from 'react-router';
import {
  medpard_en,
} from '../common';
import Routes from './routes';
import { store } from './store';
import 'react-perfect-scrollbar/dist/css/styles.css';
import { MessageProvider, medpardTheme, commonMessages_en, GlobalErrorPage } from '../basiccomponents';
import useErrorBoundary from 'use-error-boundary';
import {
  createStyles,
  jssPreset,
  makeStyles,
  StylesProvider,
} from '@mui/styles';
import { createTheme, ThemeProvider, StyledEngineProvider } from '@mui/material/styles';
import constants from '../config/constants';
import { isEmpty } from 'lodash';

const jss = create(jssPreset());
const useStyles = makeStyles(() => createStyles({
  '@global': {
    '*': {
      boxSizing: 'border-box',
      margin: 0,
      padding: 0,
    },
    html: {
      '-webkit-font-smoothing': 'antialiased',
      '-moz-osx-font-smoothing': 'grayscale',
      height: '100%',
      width: '100%',
    },
    body: {
      height: '100%',
      width: '100%',
      backgroundColor: 'rgb(255, 255, 255)', // get it from theme, lead asked for pure white
    },
    '#root': {
      height: '100%',
      width: '100%',
    },
  },
}));

const messages = {
  en: { ...medpard_en, ...commonMessages_en, lang: constants.LANG }
};

const jurisdiction = new URLSearchParams(window.location.search).get('jurn')?.toUpperCase();
!isEmpty(jurisdiction) && sessionStorage.setItem('jurn', jurisdiction);

function AppContent() {
  useStyles();

  return (
    <MessageProvider messages={messages} urlParamKey={constants.URL_PARAM_KEY}>
      <Routes />
    </MessageProvider>
  );
}

const App = () => {
  const {
    ErrorBoundary,
  } = useErrorBoundary({
    onDidCatch: (error, errorInfo) => {
      // For logging/reporting
      console.error('error****', error);
      console.error('errorInfo', errorInfo);
    },
  });

  return (
    <StylesProvider jss={jss}>
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={createTheme(medpardTheme)}>
          <Provider store={store}>
            <Router>
              <MessageProvider messages={messages} urlParamKey={constants.URL_PARAM_KEY}>
              <ErrorBoundary
                render={() => <AppContent />}
                renderError={() => (                  
                    <GlobalErrorPage homeUrl={constants.HOME_URL} />                  
                )}
              />
              </MessageProvider>
            </Router>
          </Provider>
        </ThemeProvider>
      </StyledEngineProvider>
    </StylesProvider>
  );
};

export default App;
