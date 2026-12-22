/*
 * PageLayout
 * Make this as the parent most element
 * Page level layout which gives below components
 *  Breadcrumb
 *  Top Right Section
 */

import React from 'react';
import {
  string,
  func,
  shape,
  arrayOf,
  bool,
  oneOfType,
  node,
  array,
  number
} from 'prop-types';
import { Helmet } from 'react-helmet';
import clsx from 'clsx';
import { makeStyles } from '@mui/styles';
import LoadingIndicator from '../LoadingIndicator';
import { convertToREM } from '../../utils';

export const pageGutter = 10;

const useBaseStyles = makeStyles(() => ({
  /* MODULE LAYOUT  */
  flexContainer: {
    display: 'flex',
    flexDirection: 'column',
    padding: 0,
    margin: 0,
    width: '100%',
  },
  flexItem: (props) => ({
    width: '100%',
    paddingLeft: convertToREM(props.leftGutter),
    paddingRight: convertToREM(pageGutter),
  }),
  /* TOP PANEL */
  topPanel: {
    paddingTop: convertToREM(12),
    paddingBottom: convertToREM(12),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
}));

const BaseLayout = ({
  leftGutter,
  page,
  isLoading,
  topRightSection,
  children
}) => {
  const classes = useBaseStyles({ leftGutter: leftGutter || pageGutter });

  return (
    <div className={classes.flexContainer} data-testid="page-layout">
      <Helmet
        title={page.title}
        meta={page.meta}
      />
      <LoadingIndicator show={isLoading} />
      <div
        className={clsx(
          classes.flexItem,
          classes.topPanel
        )}
      >
        {topRightSection ? topRightSection() : null}
      </div>
      <>
        {children}
      </>

    </div>
  );
};

BaseLayout.propTypes = {
  leftGutter: number,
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
  children: oneOfType([
    arrayOf(node),
    node
  ]),
};
export default BaseLayout;
