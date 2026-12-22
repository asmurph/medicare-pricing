import React from 'react';
import { Grid as MUIGrid } from '@mui/material';
import PropTypes, { number, oneOfType, string, bool } from 'prop-types';
import { v4 as uuidv4 } from 'uuid';

const Grid = React.forwardRef((props, ref) => {
	const {
		dataTestid,
		columns,
		rowJustify,
		gridSpacing,
		gridContainerSpacing,
		columnElementSpacing,
		rowElementSpacing,
		children,
		id = `grid-${uuidv4()}`,
		gridContainerClassName,
		autoWrap,
	} = props;

	const getRows = () => {
		let row = [];
		let rows = [];
		if (React.Children.count(children) === 1) {
			let rowElement = React.createElement(
				MUIGrid,
				{ item: true, xs: gridSpacing, key: 0 },
				children,
			);
			row.push(rowElement);
			rows.push(row);
			return rows;
		}
		React.Children.map(children, (child, i) => {
			let rowElement = React.createElement(
				MUIGrid,
				{ item: true, xs: gridSpacing, key: i },
				child,
			);
			row.push(rowElement);

			if(!autoWrap) {
				if ((i + 1) % columns === 0) {
					rows.push(row);
					row = [];
				}
				if (row.length < columns && React.Children.count(children) - 1 === i) {
					rows.push(row);
					row = [];
				}
			}
		});

		if(autoWrap) {
			rows.push(row);
		}

		return rows;
	};
	return (
		<MUIGrid
			container
			spacing={rowElementSpacing}
			data-testid={dataTestid}
			id={id}
			ref={ref}
			className={gridContainerClassName}
		>
			{getRows().map((row, index) => {
				return (
					<MUIGrid
						container
						item
						xs={gridContainerSpacing}
						spacing={columnElementSpacing}
						key={index}                         	
						justifyContent={rowJustify}
					>
						{row}
					</MUIGrid>
				);
			})}
		</MUIGrid>
	);
});


Grid.propTypes = {
	/**
	 * data test id for identifying the element in testing.
	 */
	dataTestid: PropTypes.string,
	/**
	 * Number of columns required
	 */
	columns: PropTypes.number.isRequired,
	/**
	 * Spacing between rows from 1 to 10
	 */
	rowElementSpacing: PropTypes.number,
	/**
	 * Defines the justify-content style property. It is applied for all screen sizes.
	 */
	rowJustify: PropTypes.string,
	/**
	 * Spacing between columns from 1 to 10
	 */
	columnElementSpacing: PropTypes.number.isRequired,
	/**
	 * Spacing between columns from 1 to 10
	 */
	gridSpacing: oneOfType([string, number, bool]),
	/**
	 * Spacing between columns from 1 to 10
	 */
	gridContainerSpacing: oneOfType([string, number, bool]),
	/**
	 * Grid id
	 */
	id: PropTypes.string,
	children: PropTypes.node,
	/**
	 * Styles applied to the root grid.
	 */
	gridContainerClassName: PropTypes.string,
	/**
	 * wrap all elements in single row grid
	 */
	autoWrap: PropTypes.bool,
};

Grid.defaultProps = {
	dataTestid: 'gridTestId',
	columns: 1,
	rowElementSpacing: 1,
	rowJustify: 'flex-start',
	gridSpacing: 'auto',
	gridContainerSpacing: 12,
	columnElementSpacing: 5,
	autoWrap: false
};

export default Grid;
