/*
 * Global Error Page
 */

import React, { useContext } from 'react';
import { string } from 'prop-types';
import PageLayout from '../PageLayout/PageLayout';
import { Typography, Link } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { MessageContext } from '../Context';

const useStyles = makeStyles(() => ({
    textContent: {
        marginTop: 10,
        marginBottom: 20
    }
}));

function GlobalErrorPage({ homeUrl }) {
    const classes = useStyles();
    const messages = useContext(MessageContext);

    return (
        <PageLayout
            layoutType="content"
            page={{
                title: messages.errorPage.page.title,
                meta: [{
                    name: messages.errorPage.page.meta.name,
                    content: messages.errorPage.page.meta.content
                }]
            }}
            renderContent={() => (
                <>
                    <Typography variant="h5" style={{ color: '#EB1405' }}>
                        {messages.errorPage.content.headline}
                    </Typography>
                    <Typography variant="body1" className={classes.textContent}>
                        {messages.errorPage.content.preLinkText}
                        {' '}
                        <Link href={homeUrl} underline="always">
                            {messages.errorPage.content.linkLabel}
                        </Link>
                        {' '}
                        {messages.errorPage.content.postLinkText}
                    </Typography>
                </>
            )}
        />
    );
}

GlobalErrorPage.propTypes = {
    homeUrl: string
};

export default GlobalErrorPage;

