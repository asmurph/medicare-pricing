import React from 'react';
import { CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';
import { v4 as uuidv4 } from 'uuid';

const ProgressIndicator = React.forwardRef((props, ref) => {
	const {
		className,
		classes,
		dataTestid,
		circlecolor,
		circleSize,
		circleThickness,
		progressValue,
		variant,
		disableShrink,
		id = `progress-${uuidv4()}`,
	} = props;

	return (
		<CircularProgress
			className={className}
			classes={classes}
			data-testid={dataTestid}
			color={circlecolor}
			size={circleSize}
			thickness={circleThickness}
			value={progressValue}
			variant={variant}
			disableShrink={disableShrink}
			id={id}
			ref={ref}
		/>
	);
});

ProgressIndicator.propTypes = {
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
	 * The color of the circle progress indicator
	 */
	circlecolor: PropTypes.oneOf(['inherit', 'primary', 'secondary']),
	/**
	 * The size of the circle progress indicator
	 */
	circleSize: PropTypes.number,
	/**
	 * The thickness of the circle progress indicator
	 */
	circleThickness: PropTypes.number,
	/**
	 * The value of the circle progress indicator to show how much progress is done.
	 */
	progressValue: PropTypes.number,
	/**
	 * The variant of the circle progress indicator to show progress indicator infinitely (indeterminate) or static
	 */
	variant: PropTypes.oneOf(['determinate', 'indeterminate', 'static']),
	/**
	 * Under heavy load, the progress indicator animation lost or see random
	 * circular ring widths. Use disableShrink=true property to mitigate the issue.
	 */
	disableShrink: PropTypes.bool,
	/**
	 * Progress id
	 */
	id: PropTypes.string,
};

ProgressIndicator.defaultProps = {
	circlecolor: 'primary',
	circleSize: 40,
	dataTestid: 'progressIndicatorTestid',
	circleThickness: 3.6,
	variant: 'indeterminate',
	disableShrink: false,
};

export default ProgressIndicator;
