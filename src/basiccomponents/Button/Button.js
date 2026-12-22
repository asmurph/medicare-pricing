import React from 'react';
import { Button as MUIButton, IconButton, Tooltip } from '@mui/material';
import PropTypes from 'prop-types';
import { v4 as uuidv4 } from 'uuid';

const Button = React.forwardRef((props, ref) => {
	const {
		classes,
		className,
		dataTestid,
		variant,
		color,
		disabled,
		href,
		isElevationDisabled,
		isIconButton,
		size,
		buttonLeftIcon,
		buttonRightIcon,
		iconAriaLabel,
		style,
		buttonType,
		children,
		onClick,
		id = `button-${uuidv4()}`,
		ariaLabel,
		fullWidth,
		edge,
		exact,
		to,
		component,
		activeClassName,
		disableRipple,
		title,
		onMouseEnter,
		onMouseLeave
	} = props;

	const iconButton = () => (
		<IconButton
			classes={classes}
			className={className}
			aria-label={iconAriaLabel}
			color={color}
			disabled={disabled}
			size={size}
			style={style}
			type={buttonType}
			onClick={onClick}
			id={id}
			data-testid={dataTestid}
			edge={edge}
			ref={ref}
			onMouseEnter={onMouseEnter}
			onMouseLeave={onMouseLeave}
		>
			{children}
		</IconButton>
	);

	return isIconButton ? (
		title ? (
			<Tooltip title={title}>
			  {iconButton()}
			</Tooltip>
		  ) : iconButton()
	) : (
		<MUIButton
			classes={classes}
			className={className}
			color={color}
			disabled={disabled}
			disableElevation={isElevationDisabled}
			href={href}
			size={size}
			variant={variant}
			style={style}
			startIcon={buttonLeftIcon}
			endIcon={buttonRightIcon}
			type={buttonType}
			onClick={onClick}
			id={id}
			data-testid={dataTestid}
			disableRipple={disableRipple}
			aria-label={ariaLabel}
			fullWidth={fullWidth}
			ref={ref}
			activeclassname={activeClassName}
			to={to}
			exact={exact}
			component={component}
			onMouseEnter={onMouseEnter}
			onMouseLeave={onMouseLeave}
		>
			{children}
		</MUIButton>
	);
});

Button.propTypes = {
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
	 * The variant to use.
	 */
	variant: PropTypes.oneOf(['text', 'outlined', 'contained']),
	/**
	 * The color of the component. It supports those theme colors that make sense for this component.
	 */
	color: PropTypes.oneOf(['inherit', 'primary', 'secondary']),
	/**
	 * If true, the button will be disabled.
	 */
	disabled: PropTypes.bool,
	/**
	 * The URL to link to when the button is clicked. If defined, an a element will be used as the root node.
	 */
	href: PropTypes.string,
	/**
	 * If true, no elevation is used.
	 */
	isElevationDisabled: PropTypes.bool,
	/**
	 * If true, the supplied icon as child used as button
	 */
	isIconButton: PropTypes.bool,
	/**
	 * The size of the button. small is equivalent to the dense button styling.
	 */
	size: PropTypes.oneOf(['small', 'medium', 'large']),
	/**
	 * Element placed before the children.
	 */
	buttonLeftIcon: PropTypes.node,
	/**
	 * Element placed after the children.
	 */
	buttonRightIcon: PropTypes.node,
	/**
	 * The arial label used for icon as button
	 */
	iconAriaLabel: PropTypes.string,
	/**
	 * CSS appied to button/icon button
	 */
	style: PropTypes.object,
	/**
	 * Used to control the button's purpose.
	 * This prop passes the value to the type attribute of the native button component.
	 */
	buttonType: PropTypes.oneOf(['submit', 'reset', 'button']),
	/**
	 * Button id
	 */
	id: PropTypes.string,
	/**
	 * The arial label used for button
	 */
	ariaLabel: PropTypes.string,
	/**
	 * If true, the button will take up the full width of its container.
	 */
	fullWidth: PropTypes.bool,
	/**
	 * If given, uses a negative margin to counteract the padding on one side
	 * (this is often helpful for aligning the left or right side of the icon with
	 * content above or below, without ruining the border size and shape).
	 */
	edge: PropTypes.oneOf(['start', 'end', PropTypes.bool]),
	/**
	 * The content of the button.
	 */
	children: PropTypes.node,
	/**
	 * handle on click function.
	 */
	onClick: PropTypes.func,
	/**
	 * Set a active style.
	 */
	activeClassName: PropTypes.string,
	/**
	 * to support routing .
	 */
	to: PropTypes.string,
	/**
	 * to support routing .
	 */
	exact: PropTypes.string,
	/**
	 * The component used for the root node.
	 * Either a string to use a HTML element or a component.
	 */
	component: PropTypes.elementType,
	/**
	 * If true, the ripple effect will be disabled.
	 */
	disableRipple: PropTypes.bool,
	/**
	 * Tootltip for the icon button
	 */
	title: PropTypes.string,
	/**
	 * handle on mouse enter function.
	 */
	 onMouseEnter: PropTypes.func,
	 /**
	 * handle on mouse leave function.
	 */
	onMouseLeave: PropTypes.func,
};

Button.defaultProps = {
	dataTestid: 'buttonTestId',
	variant: 'contained',
	color: 'primary',
	disabled: false,
	isElevationDisabled: false,
	isIconButton: false,
	size: 'medium',
	buttonType: 'button',
	fullWidth: false,
	edge: null,
	activeClassName: null
};

export default Button;
