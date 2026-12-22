import React, { useContext } from 'react';
import {
  Box, Typography, Divider, useTheme, useMediaQuery
} from '@mui/material';
import Button from '../Button';
import clsx from 'clsx';
import {
  func, object, bool, string
} from 'prop-types';
import { AlertMessages } from '../AlertMessage';
import ErrorMessage from '../ErrorMessage';
import { MessageContext } from '../Context';
import { makeStyles } from '@mui/styles';
import isEmpty from 'lodash/isEmpty';
import pick from 'lodash/pick';

const useStyles = makeStyles((theme) => ({
  contentArea: {
    width: '100%',
    height: '100%'
  },
  divider: {
    marginBottom: 16,
    marginTop: 16
  },
  form: {
    [theme.breakpoints.down('lg')]: {
      flexDirection: 'column'
    }
  },
  divContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    height: 'inherit',
    width: 'inherit',
  },
  alignButtonsRight: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '30px',
    [theme.breakpoints.down('lg')]: {
      marginTop: '20px'
    }
  },
  heading: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#666666',
    flexShrink: 0,
  },
  instructionHeading: {
    fontSize: '1rem',
    marginTop: '30px',
    fontWeight: 'bold',
    color: '#666666',
    flexShrink: 0,
  },
  headingText: {
    fontSize: '1.25rem',
    color: '#666666',
    flexShrink: 0,
  },
  content: {
    borderRadius: 4,
    lineHeight: 2,
    '& .MuiTypography-body1': {
      lineHeight: 2
    },
    '& p': {
      lineHeight: 2
    }
  },
  requiredField: {
    ...theme.requiredFields,
    marginBottom: 16,
    marginTop: 20
  },
  dialogInfo: {
    marginTop: 12
  },
  dialogContent: {
    display: 'flex',
    flexDirection: 'column'
  }
}));

const FormPageLayout = (props) => {
  const {
    pageHeader,
    pageHeaderText,
    pageInstructions,
    alertMessages,
    hideDivider,
    renderForm,
    formButtonProps = {},
    onSubmitHandler,
    onClearHandler,
    topActions,
    showSubmitButton = true,
    showClearButton = true,
    showRequiredField = true,
    isContentForm = true,
    alignButtonsRight,
    submitButtonStyle = null,
    formStyle = null,
  } = props;
  const classes = useStyles();
  const theme = useTheme();
  const Messages = useContext(MessageContext);
  const isSmMdDevice = useMediaQuery(theme.breakpoints.down('md'));
  const pageHeaderProps = {
    flexDirection: isSmMdDevice ? 'column' : 'row',
    alignItems: isSmMdDevice ? 'flex-start' : 'center'
  };
  const {
    submitButtonProps,
    buttonLabel
  } = formButtonProps;

  const renderInstructions = () => {
    const instructionsToRender = (
      <Typography className={classes.content}>
        {pageInstructions()}
      </Typography>
    );
    return (
      <Box textAlign={isSmMdDevice ? 'justify' : 'unset'} data-testid="form-page-layout-info" mt={1}>
        <Typography className={classes.instructionHeading}>{Messages.searchInfo.header}</Typography>
        {instructionsToRender}
      </Box>
    );
  };

  return (
    <Box data-testid="form-page-layout" className={classes.contentArea}>
      {
        (pageHeader || topActions) ? (
          <Box justifyContent="space-between" display="flex" {...pageHeaderProps}>
            {pageHeader ? <Box><Typography role="heading" aria-level="1" className={classes.heading}>{pageHeader}</Typography></Box> : null}
            {pageHeaderText ? <Box><Typography className={classes.headingText}>{pageHeaderText}</Typography></Box> : null}
          </Box>
        ) : null
      }

      {
        (pageInstructions) ? (
          renderInstructions()
        ) : null
      }
      {topActions && topActions !== null ? <Box display="flex" justifyContent="flex-end" mb={1}>{topActions()}</Box> : null}

      {showRequiredField
        ? <Typography className={classes.requiredField}>{Messages.searchInfo.requiredField}</Typography>
        : null}
      {!hideDivider ? <Divider className={classes.divider} /> : null}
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

      {/* Alert Messages start */}
      {!isEmpty(alertMessages) ? <AlertMessages {...pick(alertMessages, ['info', 'warning', 'error', 'success'])} /> : null}
      {/* Alert Messages end */}

      <Box>
        {isContentForm
          ? (
            <form className={clsx(classes.form, formStyle)} onSubmit={onSubmitHandler} data-testid="form-container">
              <div className={classes.divContainer}>
                {renderForm()}
              </div>
              {showClearButton || showSubmitButton
                ? (
                  <Box
                    display="flex"
                    flex={1}
                    mb={6}
                    className={clsx(alignButtonsRight ? classes.alignButtonsRight : '', submitButtonStyle)}
                  >
                    {showSubmitButton
                      ? (
                        <Button
                          {...submitButtonProps}
                          buttonType="submit"
                          color="primary"
                          variant="contained"
                          size="medium"
                          dataTestid="form-submit-button"
                        >
                          <Typography variant="button">{buttonLabel.submitBtnLabel || Messages.searchUI.form.submitButton.label}</Typography>
                        </Button>
                      )
                      : null}
                    {showClearButton
                      ? (
                        <>
                          <Box mr="10px" />
                          <Button
                            buttonType="button"
                            color="secondary"
                            onClick={onClearHandler}
                            dataTestid="form-clear-button"
                          >
                            <Typography variant="button">
                              {buttonLabel.secondaryBtnLabel || Messages.searchUI.form.clearButton.label}
                            </Typography>
                          </Button>
                        </>
                      )
                      : null}

                  </Box>
                )
                : null}
            </form>
          )
          : (
            <div>
              {renderForm()}
            </div>
          )}
      </Box>
    </Box>
  );
};

FormPageLayout.propTypes = {
  pageHeader: string,
  pageHeaderText: string,
  pageInstructions: func,
  hideDivider: bool,
  topActions: func,
  renderForm: func,
  formButtonProps: object,
  onSubmitHandler: func,
  onClearHandler: func,
  showSubmitButton: bool,
  showClearButton: bool,
  showRequiredField: bool,
  isContentForm: bool,
  alignButtonsRight: bool,
  submitButtonStyle: string,
  formStyle: string,
  portalDlgMsgCloseCB: func,
};
export default FormPageLayout;
