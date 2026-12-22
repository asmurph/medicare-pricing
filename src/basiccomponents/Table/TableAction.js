import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from '@mui/material';
import Button from '../Button';
import Tooltip from '../Tooltip';
import clsx from 'clsx';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles(()=> ({
	button: {
		padding: 10
	},
	disableButton: {
		'& .MuiSvgIcon-root': {
			color: 'inherit'
		}
	}
}));

const TableAction = (props)=> {
	const {
		data,
		disabled,
	} = props;

	const classes= useStyles();
	let action = props.action;
	
	if (typeof action === 'function') {
		action = action(data);
		if (!action) {
		  return null;
		}
	}
  
	if (action.action) {
		action = action.action(data);
		if (!action) {
		  return null;
		}
	  }
	  
	if (action.hidden) {
		return null;
	}
  
	const disableButton = action.disabled || disabled;

	const icon = typeof action.icon === 'string' ? (
		<Icon {...action.iconProps}>{action.icon}</Icon>
	) : typeof action.icon === 'function' ? (
		action.icon({ ...action.iconProps, disabled: disableButton })
	) : (
		<action.icon />
	);

	const handleOnClick = event => {
		if (action.onClick) {
		  action.onClick(event, data);
		  event.stopPropagation();
		}
	};

	const button = (
		<Button
			size={props.size}
			color="inherit"
			disabled={disableButton}
			onClick={handleOnClick}
			isIconButton 
			className={ clsx(classes.button, {[classes.disableButton]: disableButton})}
		>
			{icon}
	  </Button>
	);

	if (action.tooltip) {
		return disableButton
			? <Tooltip title={action.disabledTooltip || 'Unavailable'}><span>{button}</span></Tooltip>
			: <Tooltip title={action.tooltip}><span>{button}</span></Tooltip>;
	} else {
		return button;
	}
};

TableAction.defaultProps = {
	action: {},
	data: {}
};
  
TableAction.propTypes = {
	action: PropTypes.oneOfType([PropTypes.func, PropTypes.object]).isRequired,
	data: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
	disabled: PropTypes.bool,
	size: PropTypes.string,
};

export default TableAction;