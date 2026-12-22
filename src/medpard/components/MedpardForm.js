import { func, object } from 'prop-types';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
    Input,
    Button,
    MessageContext,
    FormPageLayout,
    Select
} from '../../basiccomponents';
import {
    Box, Grid, useTheme, useMediaQuery, Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { getJurisdiction } from '../../utils'
import React, {  useContext } from 'react';
import { envConfig } from '../../config/env/envConfig';

const {
    STATECOUNTY_API_URL,
} = envConfig;

const useStyles = makeStyles((theme) => ({
    firstRow: {
        marginBottom: 20,
        [theme.breakpoints.up('lg')]: {
            marginTop: 10,
            marginBottom: 32,
        }
    },
    item: {
        [theme.breakpoints.up('lg')]: {
            paddingTop: '0 !important',
            paddingBottom: '0 !important',
        }
    },
    input: {
        width: '100%'
    },
    btnContainer: {
        marginTop: '16px',
        display: 'flex',
        marginLeft: '250px',
        [theme.breakpoints.up('lg')]: {
            paddingTop: '0 !important',
            paddingBottom: '0 !important',
        },
    },
}));

const defaultValues = {
    stateId: '',
    countyId: '',
    specialtyId: ''
}

const schema = (formMessages) => (yup.object().shape({
    stateId: yup.string()
        .required(formMessages.stateId.errors.required),
    countyId: yup.string()
        .required(formMessages.countyId.errors.required),
    specialtyId: yup.string()
        .required(formMessages.specialtyId.errors.required)
}));

const MedpardForm = ({
    onClear,
    alertMessages,
    handleOnSubmit,
    pageInstructions,
    stateCountyDetailsCB,
    countyAndSpecialtyOptionsData
}) => {
    const classes = useStyles();
    const theme = useTheme();
    const isSmMdDevice = useMediaQuery(theme.breakpoints.up('md'));

    const Messages = useContext(MessageContext);
    const formMessages = Messages.medpard.searchUI.form;

    const jurisdiction = getJurisdiction();
    const stateArr = formMessages.stateId.options[jurisdiction];
    const {
        register,
        watch,
        setValue,
        handleSubmit,
        formState:{errors},
        control,
        reset
    } = useForm({
        defaultValues,
        resolver: yupResolver(schema(formMessages))
    });

    const onClearHandler = () => {
        reset();
        onClear();
    };

    const handleStateChange = (selectedState) => {
        setValue('countyId', '');// Reset county when state changes
        stateCountyDetailsCB(selectedState)
    };

    const countyOptions = countyAndSpecialtyOptionsData?.stateCountyDetail?.details || [];
    const specialtyOptions = countyAndSpecialtyOptionsData?.stateCountyDetail?.specialties || [];
    const onSubmitHandler = async (formDataValues) => {
        const { stateId,countyId, specialtyId } = formDataValues
        const county = stateId + ' - ' + countyId
        const specialty = specialtyId
        const formData = {
            county,
            specialty
        }
        handleOnSubmit(formData);
    };

    return (
        <FormPageLayout
            pageHeader={Messages.medpard.page.header}
            alertMessages={alertMessages}
            pageInstructions={pageInstructions}
            formButtonProps={{
                buttonLabel: {
                    submitBtnLabel: formMessages.submitButton.label
                }
            }}
            showSubmitButton={false}
            showClearButton={false}
            onSubmitHandler={handleSubmit(onSubmitHandler)}
            renderForm={() => (
                <Grid container spacing={isSmMdDevice ? 4 : 6} className={classes.firstRow}>
                    <Grid item xs={6} md={3} sm={4} lg={2} className={classes.item}>
                        <Controller
                            control={control}
                            name="stateId"
                            render={({ field: { onChange, value } }) => (
                                <Select
                                    isRequired
                                    name="stateId"
                                    classes={{
                                        select: classes.input,
                                        formControl: classes.input
                                    }}
                                    label={formMessages.stateId.label}
                                    options={stateArr}
                                    onChange={(val) => {
                                        onChange(val);
                                        handleStateChange(val);
                                    }}
                                    value={value}
                                    helperText={errors.stateId && errors.stateId.message}
                                    error={!!errors?.stateId}
                                />
                            )}
                        />
                    </Grid>
                    <Grid item xs={6} md={3} sm={4} lg={2} className={classes.item}>
                        <Controller
                            control={control}
                            name="countyId"
                            render={({ field: { onChange, value } }) => (
                                <Select
                                    isRequired
                                    name="countyId"
                                    classes={{
                                        select: classes.input,
                                        formControl: classes.input
                                    }}
                                    label={formMessages.countyId.label}
                                    options={countyOptions}
                                    onChange={(val) => {
                                        onChange(val);
                                    }}
                                    value={value}
                                    helperText={errors.countyId && errors.countyId.message}
                                    error={!!errors?.countyId}
                                />
                            )}
                        />
                    </Grid>
                    <Grid item xs={6} md={3} sm={4} lg={2} className={classes.item}>
                        <Controller
                            control={control}
                            name="specialtyId"
                            render={({ field: { onChange, value } }) => (
                                <Select
                                    isRequired
                                    name="specialtyId"
                                    classes={{
                                        select: classes.input,
                                        formControl: classes.input
                                    }}
                                    label={formMessages.specialtyId.label}
                                    options={specialtyOptions}
                                    onChange={(val) => {
                                        onChange(val);
                                    }}
                                    value={value}
                                    helperText={errors.specialtyId && errors.specialtyId.message}
                                    error={!!errors?.specialtyId}
                                />
                            )}  
                        />

                    </Grid>

                    <Grid item className={classes.btnContainer}>
                        <Button
                            buttonType="submit"
                            color="primary"
                            variant="contained"
                            size="medium"
                            dataTestid="submit-button"
                        >
                            <Typography variant="button">
                                {formMessages.submitButton.label}
                            </Typography>
                        </Button>
                        <Box style={{ marginRight: '10px' }} />
                        <Button
                            color="secondary"
                            variant="contained"
                            size="medium"
                            onClick={onClearHandler}
                            dataTestid="clear-button"
                        >
                            <Typography variant="button">
                                {formMessages.clearButton.label}
                            </Typography>
                        </Button>
                    </Grid>
                </Grid>

            )}
        />
    );
};

MedpardForm.propTypes = {
    handleOnSubmit: func.isRequired,
    pageInstructions: func,
    onClear: func.isRequired,
    alertMessages: object,
    stateCountyDetailsCB: func.isRequired,
    countyAndSpecialtyOptionsData: object
};

export default MedpardForm;
