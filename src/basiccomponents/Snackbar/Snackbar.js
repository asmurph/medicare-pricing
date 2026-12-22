import React from 'react';
import { Snackbar as MUISnackbar } from '@mui/material';
import PropTypes from 'prop-types';
import { v4 as uuidv4 } from 'uuid';

const Snackbar = React.forwardRef((props, ref) => {
	const {
		classes,
		className,
		dataTestid,
		action,
		position,
		autoHideDuration,
		children,
		disableWindowBlurListener,
		key,
		message,
		onClose,
		onEnter,
		onExited,
		open,
		transitionComponent,
		transitionDuration,
		id = `snackbar-${uuidv4()}`,
	} = props;

	return (
		<MUISnackbar
			className={className}
			classes={classes}
			id={id}
			data-testid={dataTestid}
			action={action}
			anchorOrigin={position}
			autoHideDuration={autoHideDuration}
			disableWindowBlurListener={disableWindowBlurListener}
			key={key}
			message={message}
			onClose={onClose}
			TransitionProps={{
				onEnter,
				onExited
			}}
			open={open}
			TransitionComponent={transitionComponent}
			transitionDuration={transitionDuration}
			ref={ref}
		>
			{children}
		</MUISnackbar>
	);
});

Snackbar.propTypes = {
	/**
	 * verride or extend the styles applied to the component.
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
	 * The action to display. It renders after the message, at the end of the snackbar.
	 */
	action: PropTypes.node,
	/**
	 * The position of the Snackbar.
	 */
	position: PropTypes.shape({
		horizontal: PropTypes.oneOf(['center', 'left', 'right']),
		vertical: PropTypes.oneOf(['bottom', 'top']),
	}),
	/**
	 * The number of milliseconds to wait before automatically calling the onClose function.
	 * onClose should then set the state of the open prop to hide the Snackbar.
	 */
	autoHideDuration: PropTypes.number,
	/**
	 * The content of the component.
	 */
	children: PropTypes.element,
	/**
	 * If true, the autoHideDuration timer will expire even if the window is not focused.
	 */
	disableWindowBlurListener: PropTypes.bool,
	/**
	 * When displaying multiple consecutive Snackbars
	 * from a parent rendering a single <Snackbar/>,
	 * add the key prop to ensure independent treatment of each message.
	 * e.g. <Snackbar key={message} />,
	 * otherwise, the message may update-in-place and features such as autoHideDuration may be canceled.
	 */
	key: PropTypes.any,
	/**
	 * The message to display.
	 */
	message: PropTypes.node,
	/**
	 * Callback fired when the component requests to be closed.
	 * Typically onClose is used to set state in the parent component,
	 * which is used to control the Snackbar open prop.
	 *
	 * Signature:
	 * function(event: object, reason: string) => void
	 * event: The event source of the callback.
	 * reason: Can be: "timeout" (autoHideDuration expired), "clickaway".
	 */
	onClose: PropTypes.func,
	/**
	 * Callback fired before the transition is entering.
	 */
	onExit: PropTypes.func,
	/**
	 * Callback fired when the transition has exited.
	 */
	onExited: PropTypes.func,
	/**
	 * If true, Snackbar is open.
	 */
	open: PropTypes.bool,
	/**
	 * The component used for the transition.
	 * [Follow this guide](https://material-ui.com/components/transitions/#transitioncomponent-prop) to learn more about the requirements for this component.
	 */
	transitionComponent: PropTypes.elementType,
	/**
	 * The duration for the transition, in milliseconds.
	 * You may specify a single timeout for all transitions, or individually with an object.
	 */
	transitionDuration: PropTypes.oneOfType([
		PropTypes.number,
		PropTypes.shape({
			appear: PropTypes.number,
			enter: PropTypes.number,
			exit: PropTypes.number,
		}),
	]),
	/**
	 * Component Id
	 */
	id: PropTypes.string,
	/**
	 * Callback fired before the transition is entering.
	 */
	onEnter: PropTypes.func,
};

Snackbar.defaultProps = {
	dataTestid: 'snackBarTestid',
	position: { horizontal: 'right', vertical: 'top' },
	disableWindowBlurListener: false,
};

export default Snackbar;
