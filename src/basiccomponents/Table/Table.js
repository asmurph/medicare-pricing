import React, { useRef } from 'react';
import MaterialTable, { MTableToolbar } from 'material-table';
import { tableIcons } from './utils/TableIcones';
import PropTypes from 'prop-types';
import { Paper } from '@mui/material';
import TableAction from './TableAction';
import { makeStyles } from '@mui/styles';
import clsx from 'clsx';

const useStyles = makeStyles(() => ({
	toolbarContainer: {
		'& .MuiToolbar-root':{
			paddingLeft: 0,
			paddingRight: 2,
			'& :first-child':{
				flex: 'auto'
			},
			'& :nth-child(2)': {
				width: '100%',
				paddingLeft: '0px',
				'& .MuiInput-input': {
					border: 0
				},
			}
		}
	},
	container: {
		'& td.MuiTableCell-root:first-child': {
			width: '36px'
		}
	}
}));	

const Table = props => {
	const { data, columns, dataTestid, title, localization, options,components, className,detailPanel, ...others } = props;	
	const classes = useStyles(props);
	const tableRef = useRef();
	const updatedComponents = {		
		Action: (props) => (
			<TableAction {...props} />
		),
		Toolbar: props => (
			<div style={{ backgroundColor: '#fff' }} className={classes.toolbarContainer}>
				<MTableToolbar {...props}/>            
			</div>
		),
		Container: props => <Paper className={clsx({ [classes.container]: !!detailPanel })} ref={tableRef} {...props} elevation={0}/>,
		...components,
	};
	const scrollToTop = () => {
		tableRef.current.scrollIntoView();
	};
	return (
		<MaterialTable
			title= {title || ''}
			data-testid={dataTestid}
			columns={columns}
			data={data}
			components={updatedComponents}
			localization={{				
				pagination: {
					firstAriaLabel: 'First Page',
					previousAriaLabel: 'Previous Page',
					nextAriaLabel: 'Next Page',
					lastAriaLabel: 'Last Page'
				},
				toolbar: {
					clearSearchAriaLabel: 'Clear Search',
					searchAriaLabel: 'Search table', 
					searchPlaceholder: 'Search table',
					searchTooltip: 'Search table'
				},
				...localization,
			}}
			options={{
				draggable: false,
				...options	
			}}
			onChangePage={scrollToTop}
			detailPanel={detailPanel}
			{...others}
		/>
	);
};

const RefComponent = PropTypes.shape({ current: PropTypes.element });
const StyledComponent = PropTypes.shape({
	classes: PropTypes.object,
	innerRef: RefComponent,
});

Table.propTypes = {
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
	 * Action list. An icon button will be rendered for each actions
	 */
	actions: PropTypes.arrayOf(
		PropTypes.oneOfType([
			PropTypes.func,
			PropTypes.shape({
				icon: PropTypes.oneOfType([
					PropTypes.element,
					PropTypes.func,
					PropTypes.string,
					RefComponent,
				]).isRequired,
				isFreeAction: PropTypes.bool,
				position: PropTypes.oneOf([
					'auto',
					'toolbar',
					'toolbarOnSelect',
					'row',
				]),
				tooltip: PropTypes.string,
				onClick: PropTypes.func.isRequired,
				iconProps: PropTypes.object,
				disabled: PropTypes.bool,
				hidden: PropTypes.bool,
			}),
		]),
	),
	/**
	 * Column definitions
	 */
	columns: PropTypes.arrayOf(
		PropTypes.shape({
			cellStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.func]),
			currencySetting: PropTypes.shape({
				locale: PropTypes.string,
				currencyCode: PropTypes.string,
				minimumFractionDigits: PropTypes.number,
				maximumFractionDigits: PropTypes.number,
			}),
			customFilterAndSearch: PropTypes.func,
			customSort: PropTypes.func,
			defaultFilter: PropTypes.any,
			defaultSort: PropTypes.oneOf(['asc', 'desc']),
			editComponent: PropTypes.oneOfType([PropTypes.element, PropTypes.func]),
			emptyValue: PropTypes.oneOfType([
				PropTypes.string,
				PropTypes.node,
				PropTypes.func,
			]),
			export: PropTypes.bool,
			field: PropTypes.string,
			filtering: PropTypes.bool,
			filterCellStyle: PropTypes.object,
			filterPlaceholder: PropTypes.string,
			filterComponent: PropTypes.oneOfType([PropTypes.element, PropTypes.func]),
			grouping: PropTypes.bool,
			headerStyle: PropTypes.object,
			hidden: PropTypes.bool,
			hideFilterIcon: PropTypes.bool,
			initialEditValue: PropTypes.any,
			lookup: PropTypes.object,
			editable: PropTypes.oneOfType([
				PropTypes.func,
				PropTypes.oneOf(['always', 'onUpdate', 'onAdd', 'never']),
			]),
			removable: PropTypes.bool,
			render: PropTypes.func,
			searchable: PropTypes.bool,
			sorting: PropTypes.bool,
			title: PropTypes.oneOfType([PropTypes.element, PropTypes.string]),
			type: PropTypes.oneOf([
				'string',
				'boolean',
				'numeric',
				'date',
				'datetime',
				'time',
				'currency',
			]),
		}),
	).isRequired,
	/**
	 * Component customization
	 */
	components: PropTypes.shape({
		Action: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Actions: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Body: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Cell: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Container: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		EditField: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		EditRow: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		FilterRow: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Groupbar: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		GroupRow: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Header: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		OverlayLoading: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Pagination: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Row: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
		Toolbar: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			StyledComponent,
		]),
	}),
	/**
	 * Data to be rendered
	 */
	data: PropTypes.oneOfType([
		PropTypes.arrayOf(PropTypes.object),
		PropTypes.func,
	]).isRequired,
	/**
	 * object for add, update and delete functions
	 */
	editable: PropTypes.shape({
		isEditable: PropTypes.func,
		isDeletable: PropTypes.func,
		onRowAdd: PropTypes.func,
		onRowUpdate: PropTypes.func,
		onRowDelete: PropTypes.func,
		onRowAddCancelled: PropTypes.func,
		onRowUpdateCancelled: PropTypes.func,
		isEditHidden: PropTypes.func,
		isDeleteHidden: PropTypes.func,
	}),
	/**
	 * Component(s) to be rendered on detail panel
	 */
	detailPanel: PropTypes.oneOfType([
		PropTypes.func,
		PropTypes.arrayOf(
			PropTypes.oneOfType([
				PropTypes.func,
				PropTypes.shape({
					disabled: PropTypes.bool,
					icon: PropTypes.oneOfType([
						PropTypes.element,
						PropTypes.func,
						PropTypes.string,
						RefComponent,
					]),
					openIcon: PropTypes.oneOfType([
						PropTypes.element,
						PropTypes.func,
						PropTypes.string,
						RefComponent,
					]),
					tooltip: PropTypes.string,
					render: PropTypes.func.isRequired,
				}),
			]),
		),
	]),
	/**
	 * Icons customization
	 */
	icons: PropTypes.shape({
		Add: PropTypes.oneOfType([PropTypes.element, PropTypes.func, RefComponent]),
		Check: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		Clear: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		Delete: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		DetailPanel: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		Edit: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		Export: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		Filter: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		FirstPage: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		LastPage: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		NextPage: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		PreviousPage: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		Refresh: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		ResetSearch: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		Search: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		SortArrow: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		ThirdStateCheck: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
		ViewColumn: PropTypes.oneOfType([
			PropTypes.element,
			PropTypes.func,
			RefComponent,
		]),
	}),
	/**
	 * Flag for loading animation
	 */
	isLoading: PropTypes.bool,
	/**
	 * Table Title (only render if toolbar option is true
	 */
	title: PropTypes.oneOfType([PropTypes.element, PropTypes.string]),
	/**
	 * All options of table
	 */
	options: PropTypes.shape({
		actionsCellStyle: PropTypes.object,
		actionsColumnIndex: PropTypes.number,
		addRowPosition: PropTypes.oneOf(['first', 'last']),
		columnsButton: PropTypes.bool,
		defaultExpanded: PropTypes.bool,
		debounceInterval: PropTypes.number,
		detailPanelType: PropTypes.oneOf(['single', 'multiple']),
		doubleHorizontalScroll: PropTypes.bool,
		emptyRowsWhenPaging: PropTypes.bool,
		exportAllData: PropTypes.bool,
		exportButton: PropTypes.bool,
		exportDelimiter: PropTypes.string,
		exportFileName: PropTypes.string,
		exportCsv: PropTypes.func,
		filtering: PropTypes.bool,
		filterCellStyle: PropTypes.object,
		header: PropTypes.bool,
		headerStyle: PropTypes.object,
		hideFilterIcons: PropTypes.bool,
		initialPage: PropTypes.number,
		maxBodyHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
		minBodyHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
		loadingType: PropTypes.oneOf(['overlay', 'linear']),
		overflowY: PropTypes.oneOf([
			'visible',
			'hidden',
			'scroll',
			'auto',
			'initial',
			'inherit',
		]),
		padding: PropTypes.oneOf(['default', 'dense']),
		paging: PropTypes.bool,
		pageSize: PropTypes.number,
		pageSizeOptions: PropTypes.arrayOf(
			PropTypes.oneOfType([
				PropTypes.number,
				PropTypes.shape({
					value: PropTypes.number,
					label: PropTypes.string,
				}),
			]),
		),
		paginationType: PropTypes.oneOf(['normal', 'stepped']),
		rowStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.func]),
		search: PropTypes.bool,
		searchText: PropTypes.string,
		toolbarButtonAlignment: PropTypes.oneOf(['left', 'right']),
		searchFieldAlignment: PropTypes.oneOf(['left', 'right']),
		searchFieldStyle: PropTypes.object,
		searchAutoFocus: PropTypes.bool,
		searchFieldVariant: PropTypes.oneOf(['standard', 'filled', 'outlined']),
		selection: PropTypes.bool,
		selectionProps: PropTypes.oneOfType([PropTypes.object, PropTypes.func]),
		showEmptyDataSourceMessage: PropTypes.bool,
		showFirstLastPageButtons: PropTypes.bool,
		showSelectAllCheckbox: PropTypes.bool,
		showTitle: PropTypes.bool,
		showTextRowsSelected: PropTypes.bool,
		sorting: PropTypes.bool,
		toolbar: PropTypes.bool,
		thirdSortClick: PropTypes.bool,
		draggable: PropTypes.bool
	}),
	/**
	 * All text for localization
	 */
	localization: PropTypes.shape({
		grouping: PropTypes.shape({
			groupedBy: PropTypes.string,
			placeholder: PropTypes.string,
		}),
		pagination: PropTypes.object,
		toolbar: PropTypes.object,
		header: PropTypes.object,
		body: PropTypes.object,
	}),
	/**
	 * To handle search changes
	 */
	onSearchChange: PropTypes.func,
	/**
	 *  handle column drag and drops (sourceIndex, destinationIndex)
	 */
	onColumnDragged: PropTypes.func,
	/**
	 * To handle column group removed (groupedColumn, index)
	 */
	onGroupRemoved: PropTypes.func,
	/**
	 * To handle selection changes
	 */
	onSelectionChange: PropTypes.func,
	/**
	 * To handle rows per page changes (pageSize)
	 */
	onChangeRowsPerPage: PropTypes.func,
	/**
	 * To handle page changes (page)
	 */
	onChangePage: PropTypes.func,
	/**
	 * To handle column show/hidden changes (column, hidden)
	 */
	onChangeColumnHidden: PropTypes.func,
	/**
	 * To handle order changes (orderedColumnId, orderDirection)
	 */
	onOrderChange: PropTypes.func,
	/**
	 * To handle row click (event, rowData)
	 */
	onRowClick: PropTypes.func,
	/**
	 * To handle tree data rows expand changes
	 */
	onTreeExpandChange: PropTypes.func,
	/**
	 * Could be use to pass ref over withStyles
	 */
	tableRef: PropTypes.any,
	/**
	 * Style would be applied to Container of table
	 */
	style: PropTypes.object,
	/**
	 * search toolbar aria label
	 */
	searchAriaLabel: PropTypes.string
};

Table.defaultProps = {
	dataTestid: 'tableTestid',
	actions: [],
	classes: {},
	columns: [],
	data: [],
	icons: tableIcons,
	isLoading: false,
	options: {
		actionsColumnIndex: 0,
		addRowPosition: 'last',
		columnsButton: false,
		detailPanelType: 'multiple',
		debounceInterval: 200,
		doubleHorizontalScroll: false,
		emptyRowsWhenPaging: false,
		exportAllData: false,
		exportButton: false,
		exportDelimiter: ',',
		filtering: false,
		groupTitle: false,
		header: true,
		hideFilterIcons: false,
		loadingType: 'overlay',
		padding: 'default',
		searchAutoFocus: false,
		paging: true,
		pageSize: 5,
		pageSizeOptions: [5, 10, 20],
		paginationType: 'normal',
		showEmptyDataSourceMessage: true,
		showFirstLastPageButtons: true,
		showSelectAllCheckbox: true,
		search: true,
		showTitle: true,
		showTextRowsSelected: true,
		tableLayout: 'auto',
		toolbarButtonAlignment: 'right',
		searchFieldAlignment: 'right',
		searchFieldStyle: {},
		searchFieldVariant: 'standard',
		selection: false,
		selectionProps: {},
		sorting: true,
		toolbar: true,
		defaultExpanded: false,
		detailPanelColumnAlignment: 'left',
		thirdSortClick: true,
		overflowY: 'auto',
		draggable: false
	},
	localization: {
		grouping: {
			groupedBy: 'Grouped By:',
			placeholder: 'Drag headers here to group by',
		},
		pagination: {
			labelDisplayedRows: '{from}-{to} of {count}',
			labelRowsSelect: 'Rows per page',
		},
		toolbar: {
			searchAriaLabel: 'Search table'
		},
		header: {},
		body: {
			filterRow: {},
			editRow: {
				saveTooltip: 'Save',
				cancelTooltip: 'Cancel',
				deleteText: 'Are you sure you want to delete this row?',
			},
			addTooltip: 'Add',
			deleteTooltip: 'Delete',
			editTooltip: 'Edit',
		},
	},
	style: {},
	components: {
	}
};

export default Table;
