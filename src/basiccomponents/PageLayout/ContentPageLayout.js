/*
 * ContentPageLayout
 * Make this as the parent most element
 * Page level layout which gives below components
 *  Page Title
 *  Top Right Section
 *  Page Header
 *  Search Info
 *  Search Content
 *    Search Results
 */

import React, { useRef } from 'react';
import {
  string,
  func,
  shape,
  arrayOf,
  bool,
  any,
} from 'prop-types';
import clsx from 'clsx';
import { isEmpty, pick } from 'lodash';
import PerfectScrollbar from 'react-perfect-scrollbar';
import ErrorMessage from '../ErrorMessage';
import { Box } from '@mui/material';
import { makeStyles } from '@mui/styles'
import BaseLayout, { pageGutter } from './BaseLayout';
import { AlertMessages } from '../AlertMessage'

const useStyles = makeStyles((theme) => ({
  contentArea: {
    position: 'relative',
    width: '100%',
    height: '100%',
    // use don instead of up
    [theme.breakpoints.up('md')]: {
      paddingLeft: 80,
      paddingRight: 80,
      paddingBottom: 20
    },
    [theme.breakpoints.down('md')]: {
      paddingLeft: 20,
      paddingRight: 20,
      paddingTop: 16,
      paddingBottom: 20
    },
  },
  results: {
    marginTop: 16
  },
  content: {
    height: 'fit-content'
  },
}));

function ContentPageLayout({
  page,
  isLoading,
  topRightSection,
  renderContent,
  searchResults,
  className,
  alertMessages,
  pageHeader,
}) {
  const classes = useStyles();

  const rootStyle = {
    height: '100%',
    width: '100%',
  };

  const layoutBodyRef = useRef(null);

  const scrollToTop = () => {
    const curr = layoutBodyRef.current;
    if (curr) {
      curr.scrollTop = 0;
    }
  };

  return (
    <PerfectScrollbar options={{ suppressScrollX: true }} containerRef={(el) => { layoutBodyRef.current = el; }}>
      <BaseLayout
        pageHeader={pageHeader}
        page={page}
        isLoading={isLoading}
        topRightSection={topRightSection}
        leftGutter={54}
      >
        <Box sx={rootStyle}>
          {/* INLINE ERRORS start */}
          {alertMessages?.inlineError?.message ? (
            <Box marginBottom={1.5}>
              <ErrorMessage
                errors={alertMessages?.inlineError?.message}
                headerText={alertMessages?.inlineError?.headerText}
              />
            </Box>
          ) : null}
          {/* INLINE ERRORS end */}

          {/* AlertMessages start */}
          {!isEmpty(alertMessages) ? <AlertMessages {...pick(alertMessages, ['info', 'warning', 'error', 'success'])} /> : null}
          {/* AlertMessages end */}
          <div className={clsx(classes.contentArea, className)} data-testid="content-page-layout">
            <div className={classes.content}>
              {renderContent()}
            </div>
            {/* SEARCH RESULTS STARTS */}
            {searchResults ? (
              <div className={classes.results} data-testid="content-page-search-results">
                {searchResults(scrollToTop)}
              </div>
            ) : null}
            {/* SEARCH RESULTS ENDS */}
          </div>
        </Box>
      </BaseLayout>
    </PerfectScrollbar>
  );
}

ContentPageLayout.propTypes = {
  page: shape({
    title: string,
    meta: arrayOf(
      shape({
        name: string,
        content: string
      })
    )
  }),
  isLoading: bool,
  topRightSection: func,
  renderContent: func,
  searchResults: func,
  className: string,
  alertMessages: any,
  pageHeader: any,
  searchCriteriaClassName: string
};

export default ContentPageLayout;
