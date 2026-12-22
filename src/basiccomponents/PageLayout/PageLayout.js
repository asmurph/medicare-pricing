import React from 'react';
import { oneOf } from 'prop-types';
import ContentPageLayout from './ContentPageLayout';

const PageLayout = ({ layoutType, ...restProps }) => <ContentPageLayout {...restProps} />;
PageLayout.propTypes = {
  layoutType: oneOf(['content']),
};

PageLayout.defaultProps = {
  layoutType: 'content'
};

export default PageLayout;
