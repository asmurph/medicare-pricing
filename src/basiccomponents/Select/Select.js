import React from 'react';
import { InputLabel, MenuItem, FormHelperText, FormControl, Select as MuiSelect, Chip } from '@mui/material';
import PropTypes, { oneOfType } from 'prop-types';
import { refType } from '@mui/utils';
import isEmpty from 'lodash/isEmpty';
import { v4 as uuidv4 } from 'uuid';
import clsx from 'clsx';
import { withStyles } from '@mui/styles';

const styles = theme => ({
	formControl: {},
	select: {},
	chip: { margin: 2 },
	chipDiv: { display: 'flex', flexWrap: 'wrap' },
	inlineLabel: {
		marginTop: '15px',
		marginRight: '8px'
	},
	inputLabel: {},
	menuItem: {
		maxHeight: 300
	}
});

const Select = React.forwardRef((props, ref) => {
	const labelId = `label-${uuidv4()}`;
	const {
		classes,
		className,
		dataTestid,
		inputRef,
		options,
		disableUnderline,
		placeHolder,
		isDisabled,
		value,
		error,
		helperText,
		isReadOnly,
		diaplayLabelInline,
		isRequired,
		variant,
		isMultiple,
		id = `select-${uuidv4()}`,
		onChange,
		native,
		name,
		onBlur,
		autoWidth,
		label
	} = props;

	const renderOption = option => (
		<MenuItem key={option.value} value={option.value}>
			{option.label}
		</MenuItem>
	);

	const renderLabel = () => {
		const labelTorender =
		(<InputLabel className={classes.inputLabel} shrink={shrinkValue} required={isRequired} id={labelId}>
			{label}
		</InputLabel>);

		return diaplayLabelInline ? <div data-testid="select-inline-label" className={classes.inlineLabel}>
			{labelTorender}
		</div> : labelTorender;
	};
	const handleChange = event => {
		onChange(event.target.value);
	};

	const getLabel = value => {
		let selectedObj = options && options.find(obj => obj.value === value);
		return selectedObj && selectedObj.label;
	};
	const shrinkValue = placeHolder ? true : undefined;
	const displayEmptyValue = !!placeHolder;

	const renderSelect = () => (
		<MuiSelect
			className={clsx(className, classes.select)}
			data-testid={dataTestid}
			labelId={labelId}
			disableUnderline={disableUnderline}
			id={id}
			ref={ref}
			native={native}
			value={value}
			inputProps={{ readOnly: isReadOnly,
				ref: inputRef
			 }}
			MenuProps={{
				anchorOrigin: {
					vertical: 'bottom',
					horizontal: 'left'
				},
				transformOrigin: {
					vertical: 'top',
					horizontal: 'left'
				},
				className: classes.menuItem
			}}
			autoWidth={autoWidth}
			multiple={isMultiple}
			displayEmpty={displayEmptyValue}
			renderValue={
				isMultiple
					? selected =>
						selected && (
							<div className={classes.chipDiv}>
								{selected.map(value => value && (
									<Chip
										key={value}
										label={getLabel(value)}
										className={classes.chip}
									/>
								))}
							</div>
						)
					: null
			}
			onChange={handleChange}
			name={name}
			onBlur={onBlur}
		>
			{!isEmpty(placeHolder) && (
				<MenuItem value="">
					{placeHolder}
				</MenuItem>
			)}
			{options && options.map(renderOption)}
		</MuiSelect>
	);

	return (
		<FormControl
			className={classes.formControl}
			disabled={isDisabled}
			error={error}
			variant={variant}
		>
			{label && (
				renderLabel()
			)}
			{
				(!diaplayLabelInline)
					? (<>
						{renderSelect()}
						{ helperText && <FormHelperText>{helperText}</FormHelperText> }
					</>)
					: (<div data-testid="select-inline-wrapper">
						{renderSelect()}
						{helperText && <FormHelperText>{helperText}</FormHelperText>}
					</div>)
			}
		</FormControl>
	);
});

Select.defaultProps = {
	dataTestid: 'selectTestId',
	isDisabled: false,
	value: [],
	variant: 'standard',
	diaplayLabelInline: false,
	isReadOnly: false,
	isRequired: false,
	isMultiple: false,
	error: false,
	native: false,
	autoWidth: false
};

Select.propTypes = {
	/**
	 * Override or extend the styles applied to the component.
	 */
	classes: PropTypes.shape({
		formControl: PropTypes.string,
		select: PropTypes.string,
		chip: PropTypes.string,
		chipDiv: PropTypes.string,
		inputLabel: PropTypes.string,
		inlineLabel: PropTypes.string,
		menuItem: PropTypes.string
	}),
	/**
	 * Disables the underline on the select dropdown
	 */  
	disableUnderline: PropTypes.bool,
	/**
	 * Override the classname applied to the component
	 */
	className: PropTypes.string,
	/**
	 * data test id for identifying the element in testing.
	 */
	dataTestid: PropTypes.string,

	/**
	 * Select label. Either label or placeHolder is required
	 */
	label: function (props, propName, componentName) {
		if (!props['label'] && !props['placeHolder']) {
			return new Error('label or placeHolder prop is required');
		}
		if (!props['placeHolder'] && props['label'] && typeof props['label'] !== 'string') {
			return new Error('label type should be string');
		}
	},
	/**
	 * Select placeholder. Either label or placeHolder is required
	 */
	placeHolder: function (props, propName, componentName) {
		if (!props['label'] && !props['placeHolder']) {
			return new Error('label or placeHolder prop is required');
		}
		if (!props['label'] && props['placeHolder'] && typeof props['placeHolder'] !== 'string') {
			return new Error('placeHolder type should be string');
		}
	},
	/**
	 * Array of select options Each option has following property.
	 * 'value' - value of the option.
	 * 'label' - label to show.
	 */
	options: PropTypes.arrayOf(
		PropTypes.shape({
			value: oneOfType([PropTypes.string, PropTypes.number]).isRequired,
			label:  oneOfType([PropTypes.string, PropTypes.number]).isRequired, 
		}),
	).isRequired,
	/**
	 * If true, disables the select
	 */
	isDisabled: PropTypes.bool,
	/**
	 * Selected or default value
	 */
	value: PropTypes.any,
	/**
	 * Error message to show in case of error
	 */
	error: PropTypes.bool,
	/**
	 * Show Label on left hand side
	 */
	diaplayLabelInline: PropTypes.bool,
	/**
	 * Helper text to show
	 */
	helperText: PropTypes.string,
	/**
	 * If true, the component render as read only
	 */
	isReadOnly: PropTypes.bool,
	/**
	 * If true, the component must have a value
	 */
	isRequired: PropTypes.bool,
	/**
	 * The variant to use
	 */
	variant: PropTypes.oneOf(['standard', 'outlined', 'filled']),
	/**
	 * If true, multiple selection is enabled
	 */
	isMultiple: PropTypes.bool,
	/**
	 * Select id
	 */
	id: PropTypes.string,
	/**
	 * Pass a ref to the `input` element.
	 */
	inputRef: refType,
	/**
	 * Callback function fired when a menu item is selected.
	 */
	onChange: PropTypes.func.isRequired,
	/**
	 * name attribute of the input element
	 */
	name: PropTypes.string,
	/**
	 * Callback fired when the input element is blured.
	 */
	onBlur: PropTypes.func,
	/**
	 *If true, the width of the popover will automatically be set according to the items inside the menu,
	 *otherwise it will be at least the width of the select input.
	 */
	autoWidth: PropTypes.bool,
	  /**
   * If `true`, the component uses a native `select` element.
   * @default false
   */
	native: PropTypes.bool
};

export default withStyles(styles, { name: 'OneConnectSelect' })(Select);
//export default Select;
