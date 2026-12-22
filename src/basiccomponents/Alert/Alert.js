import React from 'react';
import { Alert as MUIAlert, AlertTitle as MUIAlertTitle } from '@mui/material';
import PropTypes from 'prop-types';
import { v4 as uuidv4 } from 'uuid';

const Alert = React.forwardRef((props, ref) => {
	const {
		dataTestid,
		classes,
		className,
		id = `avatar-${uuidv4()}`,
		action,
		closeIconText,
		color,
		icon,
		onCloseHandler,
		severity,
		variant,
		alertTitle,
		children,
		style,
	} = props;

	return (
		<MUIAlert
			className={className}
			classes={classes}
			data-testid={dataTestid}
			id={id}
			action={action}
			closeText={closeIconText}
			color={color}
			icon={icon}
			onClose={onCloseHandler}
			severity={severity}
			variant={variant}
			style={style}
			ref={ref}
		>
			{alertTitle ? <MUIAlertTitle>{alertTitle}</MUIAlertTitle> : null}
			{children}
		</MUIAlert>
	);
});

Alert.propTypes = {
	/**
	 * Override or extend the styles applied to the component.
	 */
	classes: PropTypes.object,
	/**
	 * Override the classname applied to the component
	 */
	className: PropTypes.string,
	/**
	 * data test id for identifying the element in testing.
	 */
	dataTestid: PropTypes.string,
	/**
	 * The action to display. It renders after the message, at the end of the alert.
	 */
	action: PropTypes.node,
	/**
	 * Override the default label for the close popup icon button.
	 */
	closeIconText: PropTypes.string,
	/**
	 * The main color for the alert. Unless provided, the value is taken from the severity prop.
	 */
	color: PropTypes.oneOf(['error', 'info', 'success', 'warning']),
	/**
	 * Override the icon displayed before the children. Unless provided, the icon is mapped to the value of the severity prop.
	 * It can also accept boolean value to show or hide icon
	 */
	icon: PropTypes.node,
	/**
	 * Callback fired when the component requests to be closed. When provided and no action prop is set,
	 * a close icon button is displayed that triggers the callback when clicked.
	 * Signature:
	 * function(event: object) => void
	 * event: The event source of the callback.
	 */
	onCloseHandler: PropTypes.func,
	/**
	 * The severity of the alert. This defines the color and icon used.
	 * */
	severity: PropTypes.oneOf(['error', 'info', 'success', 'warning']),
	/**
	 * The variant to use.
	 */
	variant: PropTypes.oneOf(['filled', 'outlined', 'standard']),
	/**
	 * Alert title text
	 */
	alertTitle: PropTypes.string,
	/**
	 * The content of the component.
	 */
	children: PropTypes.node,
	/**
	 * Style of the component
	 */
	style: PropTypes.object,
	/**
	 * Component id
	 */
	id: PropTypes.string,
};

Alert.defaultProps = {
	dataTestid: 'alertTestId',
	closeIconText: 'Close',
	severity: 'info',
	variant: 'standard',
};

export default Alert;
