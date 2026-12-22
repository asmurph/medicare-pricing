import React, { useMemo, useContext } from 'react';
import {
    arrayOf, object
} from 'prop-types';
import { makeStyles } from '@mui/styles';
import { isEmpty, cloneDeep } from 'lodash';
import { Table, MessageContext } from '../../basiccomponents';

const useStyles = makeStyles((theme) => ({
    noRecords: theme?.tableNoRecords,
    resultsContainer: {
        width: '100%',
        marginBottom: '30px'
    },
}));

const getFormattedData = (results) => cloneDeep(results);

const createTableOptions = (data = []) => ({
    toolbar: data.length > 10,
    search: data.length > 10,
    showTitle: false,
    sorting: data.length > 1,
    paging: data.length > 10,
    thirdSortClick: false,
    hideFilterIcons: true,
    showEmptyDataSourceMessage: true,
    pageSize: 10,
    pageSizeOptions: [{ value: data.length, label: 'All' }, 10, 25, 50, 100],
    emptyRowsWhenPaging: false,
});

export const createTableColumns = (tableMessages) => [
    {
        title: tableMessages.columnHeaders.providerName,
        field: 'providerName',
        type: 'string',
    },
    {
        title: tableMessages.columnHeaders.addressLine,
        field: 'addressLine',
        type: 'string',
    },
    {
        title: tableMessages.columnHeaders.city,
        field: 'city',
        type: 'string',
    },
    {
        title: tableMessages.columnHeaders.state,
        field: 'state',
        type: 'string',
    },
    {
        title: tableMessages.columnHeaders.zipcode,
        field: 'zipcode',
        type: 'string',
    },
    {
        title: tableMessages.columnHeaders.contactNumber,
        field: 'contactNumber',
        type: 'string',
    }
];

const MedpardResults = ({
    results = [],
    searchQuery,
}) => {
    const classes = useStyles();
    const Messages = useContext(MessageContext);
    const tableMessages = Messages.medpard.searchResults.table
    const tableColumns = useMemo(() => createTableColumns(tableMessages), [tableMessages]);
    const tableOptions = useMemo(() => createTableOptions(results), [results]);
    const tableData = getFormattedData(results);

    const noRecordsMessage = (
        <div className={classes.noRecords}>
            {
                isEmpty(searchQuery) ? tableMessages.noRecords : tableMessages.noRecordsFound
            }
        </div>
    );

    return (
        <div className={classes.resultsContainer}>
            <Table
                data={tableData}
                columns={tableColumns}
                options={tableOptions}
                localization={{
                    body: {
                        emptyDataSourceMessage: noRecordsMessage,
                    }
                }}
            />
        </div>
    );
};
MedpardResults.propTypes = {
    results: arrayOf(
        object
    ),
    searchQuery: object,
};

export default MedpardResults;
