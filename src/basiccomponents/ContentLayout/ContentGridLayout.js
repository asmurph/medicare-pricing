import React from 'react';
import {
  string, arrayOf, shape, any, number, func, bool
} from 'prop-types';
import {
  Typography,
  Tooltip
} from '@mui/material';
import Button from '../Button';
import Grid from '../Grid';
import { makeStyles } from '@mui/styles';
import { v4 as uuidv4 } from 'uuid';
import { convertToREM } from '../../utils';

const useGridStyles = makeStyles(() => ({
  root: {
    marginTop: 20,
    marginBottom: 20,
    '& .MuiGrid-item .MuiGrid-grid-xs-auto': {
      padding: 0,
      flex: 0.167,
      marginBottom: 30
    },
    '& .MuiGrid-item:last-child .MuiGrid-grid-xs-auto': {
      marginBottom: 0
    }
  },
  container: {
    '& .MuiGrid-spacing-xs-5': {
      margin: 0,
      padding: 0
    },
  }
}));

const useStyles = makeStyles(() => ({
  label: {
    fontSize: convertToREM(13),
    color: '#454545',
    paddingBottom: 3,
  },
  labelValue: {
    fontSize: convertToREM(16),
    color: '#454545',
    paddingBottom: 3,
  },
}));

const labelRenderer = ({ rowValue, tooltipText, linkAction }) => {
  const valueText = rowValue || '---';
  if (tooltipText) {
    return <Tooltip title={tooltipText}><span>{valueText}</span></Tooltip>;
  }
  if (linkAction) {
    return <Button color="secondary" onClick={linkAction}>{rowValue}</Button>;
  }
  return valueText;
};

const ContentGridLayout = ({
  data,
  editMode,
  gridColumns = 6,
}) => {
  const gridClasses = useGridStyles();
  const classes = useStyles();
  if (!(Array.isArray(data) && data.length > 0)) {
    return null;
  }

  return (
    <Grid
      columns={gridColumns}
      rowJustify="flex-start"
      classes={gridClasses}
      id={`grid-${uuidv4()}`}
      dataTestid="contentGrid"
    >
      {data.map((row, index) => (
        <div key={index}>
          {editMode && row.renderEditableInput ? row.renderEditableInput()
            : (
              <>
                <Typography className={classes.label}>{row.label}</Typography>
                <Typography className={classes.labelValue}>
                  {labelRenderer({
                    rowValue: row.value,
                    tooltipText: row.tooltip,
                    linkAction: row.linkAction
                  })}
                </Typography>
              </>
            )}
        </div>
      ))}
    </Grid>
  );
};

ContentGridLayout.propTypes = {
  data: arrayOf(shape({
    label: string.isRequired,
    value: any,
    renderEditableInput: func,
    tooltip: any
  })).isRequired,
  gridColumns: number,
  editMode: bool
};

export default ContentGridLayout;
