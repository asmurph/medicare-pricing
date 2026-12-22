import React from 'react';
import PropTypes from 'prop-types';
import { Tooltip as MUITooltip } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';

const Tooltip = React.forwardRef((props, ref) => {
	const {
		classes,
		className,
		arrow,
		title,
		ariaLabel,
		children,
		id = `tooltipDefaultId-${uuidv4()}`,
		popperProps,
		disableFocusListerner,
		disableHoverListerner,
		disableTouchListerner,
		transitionComponent,
		transitionProps,
		enterDelay,
		leaveDelay,
		placement,
		dataTestid,
		disableInteractive,
		onOpen,
		onClose,
		open,
	} = props;

	return (
		<MUITooltip
			data-testid={dataTestid}
			classes={classes}
			className={className}
			id={id}
			title={title}
			arrow={arrow}
			aria-label={ariaLabel}
			disableInteractive={disableInteractive}
			enterDelay={enterDelay}
			leaveDelay={leaveDelay}
			placement={placement}
			onOpen={onOpen}
			onClose={onClose}
			TransitionComponent={transitionComponent}
			TransitionProps={transitionProps}
			PopperProps={popperProps}
			disableFocusListener={disableFocusListerner}
			disableHoverListener={disableHoverListerner}
			disableTouchListener={disableTouchListerner}
			open={open}
			ref={ref}
		>
			{children}
		</MUITooltip>
	);
});

Tooltip.propTypes = {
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
	 * The tooltip id. This prop is used to help implement the accessibility logic.
	 * If you don't provide this prop, it falls back to a randomly generated id.
	 */
	id: PropTypes.string,
	/**
	 * If true, the tooltip is shown.
	 */
	open: PropTypes.bool,
	/**
	 * Attribute used to define a string that labels the tooltip element
	 */
	ariaLabel: PropTypes.string,
	/**
	 * If true, adds an arrow to the tooltip.
	 */
	arrow: PropTypes.bool,
	/**
	 * Tooltip title. Zero-length titles string are never displayed.
	 */
	title: PropTypes.node.isRequired,
	/**
	 * The content of the tooltip component.
	 */
	children: PropTypes.element.isRequired,

	/**
	 * If true, do not respond to focus events.
	 */
	disableFocusListerner: PropTypes.bool,
	/**
	 * If true, do not respond to hover events.
	 */
	disableHoverListerner: PropTypes.bool,
	/**
	 * If true, do not respond to long press touch events.
	 */
	disableTouchListerner: PropTypes.bool,
	/**
	 * The number of milliseconds to wait before showing the tooltip. Has no impact on 'enterTouchDelay'.
	 */
	enterDelay: PropTypes.number,
	/**
	 * The number of milliseconds to wait before hidding the tooltip. Has no impact on 'leaveTouchDelay'.
	 */
	leaveDelay: PropTypes.number,
	/**
	 * Makes a tooltip not interactive, i.e. will close when the user hovers over the tooltip before the 'leaveDelay' is expired.
	 */
	 disableInteractive: PropTypes.bool,
	/**
	 * Tooltip placement position.
	 */
	placement: PropTypes.oneOf([
		'bottom-end',
		'bottom-start',
		'bottom',
		'left-end',
		'left-start',
		'left',
		'right-end',
		'right-start',
		'right',
		'top-end',
		'top-start',
		'top',
	]),

	/**
	 * A callback function fired when the component requests to be open. It takes an event whose value is an object
	 * event: The event source of the callback
	 */
	onOpen: PropTypes.func,
	/**
	 * A callback function fired when the component requests to be closed. It takes an event whose value is an object
	 * event: The event source of the callback
	 */
	onClose: PropTypes.func,

	/**
	 * The component used for the transition.
	 * [Follow this guide](https://material-ui.com/components/transitions/#transitioncomponent-prop) to learn more about the requirements for this component.
	 */
	transitionComponent: PropTypes.elementType,

	/**
	 * Props applied to the Transition element.
	 */
	transitionProps: PropTypes.object,
	/**
	 * Props applied to the Popper element.
	 */
	popperProps: PropTypes.object,
};

Tooltip.defaultProps = {
	dataTestid: 'tooltipTestId',
	arrow: false,
	placement: 'bottom',
	disableFocusListerner: false,
	disableHoverListerner: false,
	disableTouchListerner: false,
	enterDelay: 100,
	disableInteractive: true,
	leaveDelay: 0,
	leaveTouchDelay: 1500,
};

export default Tooltip;
