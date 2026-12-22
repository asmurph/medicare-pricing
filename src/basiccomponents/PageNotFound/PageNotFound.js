/*
 * Page Not Found
 */

import React, { useContext } from 'react';
import { string, } from 'prop-types';
import {
  Typography, Link
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import PageLayout from '../PageLayout/PageLayout';
import { MessageContext } from '../Context';

const useStyles = makeStyles(() => ({
  textContent: {
    marginTop: 10,
    marginBottom: 20
  }
}));

function PageNotFound({ homeUrl }) {
  const classes = useStyles();
  const messages = useContext(MessageContext);

  return (
    <PageLayout
      layoutType="content"
      page={{
        title: messages.pageNotFound.page.title,
        meta: [{
          name: messages.pageNotFound.page.meta.name,
          content: messages.pageNotFound.page.meta.content
        }]
      }}
      renderContent={() => (
        <>
          <Typography variant="h5" style={{ color: '#EB1405' }}>
            {messages.pageNotFound.content.headline}
          </Typography>
          <Typography variant="body1" className={classes.textContent}>
            {messages.pageNotFound.content.preLinkText}
            {' '}
            <Link href={homeUrl} underline="always">
              {messages.pageNotFound.content.linkLabel}
            </Link>
            {' '}
            {messages.pageNotFound.content.postLinkText}
          </Typography>
        </>
      )}
    />
  );
}

PageNotFound.propTypes = {
  homeUrl: string
};

export default PageNotFound;
