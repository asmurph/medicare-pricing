/*
 * MedpardContainer
 */

import React, { useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Typography,Link } from "@mui/material";
import {
	selectIsLoading,
	getMedpardDetails,
	getMedpardStateDetails,
	selectSearchResults,
	selectSearchQuery,
	clearSearch,
	selectAlertMessages,
	selectCountyAndSpecialtyOptions
} from '../medpardSlice';
import { MessageContext, PageLayout } from '../../basiccomponents';
import { sanitizeObject } from '../../utils';
import { MedpardForm, MedpardResults} from '../components';

const MedpardContainer = () => {
	const dispatch = useDispatch();
	const Messages = useContext(MessageContext);
	const isLoading = useSelector(selectIsLoading);
	const medpardResults = useSelector(selectSearchResults);
	const searchQuery = useSelector(selectSearchQuery);
	const alertMessages = useSelector(selectAlertMessages);
	const countyAndSpecialtyOptions = useSelector(selectCountyAndSpecialtyOptions);

	const onClear = () => dispatch(clearSearch());

	const onSubmit = (formData) => {
		dispatch(getMedpardDetails(sanitizeObject(formData)));
	}
	
	const getStateCountyDetails =(state) =>{
		const requestData = {
			state: state 
		 };
		dispatch(getMedpardStateDetails(sanitizeObject(requestData)));
	}

	const { pageInstructions } = Messages.medpard.page;
	const renderPageInstructions = () => (
		<Typography>
		  {pageInstructions.infoWithLink.textStart}{' '}
		  <Link
			href={pageInstructions.infoWithLink.link.hyperLink}
			target="_blank"
			rel="noreferrer"
			underline="always"
		  >
		  {pageInstructions.infoWithLink.link.linkLabel}
		  </Link>{' '}
		  {pageInstructions.infoWithLink.textEnd}
		</Typography>
	);

	return (
		<PageLayout
			layoutType="content"
			page={{
				title: Messages.medpard.page.title,
				meta: [{
					name: Messages.medpard.page.meta.name
				}]
			}}
			title={Messages.medpard.page.title}
			isLoading={isLoading}
			renderContent={() => (
				<MedpardForm
					isLoading={isLoading}
					onClear={onClear}
					handleOnSubmit={onSubmit}
					alertMessages={alertMessages}
					pageInstructions={renderPageInstructions}
					stateCountyDetailsCB ={getStateCountyDetails}
					countyAndSpecialtyOptionsData = {countyAndSpecialtyOptions}
				/>
			)}
			searchResults={() => {
				return <MedpardResults
					results={medpardResults?.response || []}
					searchQuery={searchQuery}
				/>
			}}
		>
		</PageLayout>
	);
};

export default MedpardContainer;