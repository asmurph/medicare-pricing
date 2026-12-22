/* eslint-disable no-param-reassign */
import {
  createAsyncThunk,
  createSlice
} from '@reduxjs/toolkit';
import {
  processError,
  thunkErrorHandler,
  getAlertMessageSlice,
} from '../redux-helpers';
import { envConfig } from '../config/env/envConfig';
import apiUriConfig from '../common/apiUriConfig';
import axiosClient from '../axios/axios';

const {
  STATECOUNTY_API_URL,PROVIDER_API_URL
} = envConfig;

const {
  stateCountySpecialtyURL,
  providerDetailsURL
} = apiUriConfig;

export const sliceName = 'medpard';

export const initialState = {
  isLoading: false,
  error: null,
  searchQuery: null,
  searchResults: null,
  countyAndSpecialtyOptions: null,
  alertMessages: {},
};

/**
 * thunks
 */
export const getMedpardDetails = createAsyncThunk(
  'medpard/getProviderDetails',
  async (payload, thunkAPI) => {
    try {
      const apiResponse = await axiosClient().post(providerDetailsURL,payload);
      const data = apiResponse?.data || {}
      return { ...data, searchQuery: payload };
    } catch (err) {
      return thunkErrorHandler({ thunkAPI, sliceName, err });
    }
  }
)

/**
 * thunks
 */
export const getMedpardStateDetails = createAsyncThunk(
  'medpard/getStateCountyDetails',
  async (payload, thunkAPI) => {
    try {
      const apiResponse = await axiosClient().post(stateCountySpecialtyURL, payload);
      const data = apiResponse?.data || {}
      return data;
    } catch (err) {
      return thunkErrorHandler({ thunkAPI, sliceName, err });
    }
  }
)
/**
 * Slice
 */

const medpardSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    clearSearch: (state) => {
      state.isLoading = false;
      state.error = null;
      state.searchQuery = null;
      state.searchResults = null;
      state.countyAndSpecialtyOptions = null;
    },
    setAlertMessage: (state, action) => {
      state.alertMessages = getAlertMessageSlice(action);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getMedpardDetails.pending, (state) => {
      state.isLoading = true;
      state.error = null;
      state.searchQuery = null;
      state.searchResults = null;
      state.alertMessages = {};
    }),
      builder.addCase(getMedpardDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        const { searchQuery, ...apiData } = action.payload;
        state.searchQuery = searchQuery;
        state.searchResults = action.payload
      }),
      builder.addCase(getMedpardDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = processError(action);
        state.searchResults = null;
      })

      builder.addCase(getMedpardStateDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.countyAndSpecialtyOptions = null;
        state.alertMessages = {};
      }),
      builder.addCase(getMedpardStateDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.countyAndSpecialtyOptions = action.payload
      }),
      builder.addCase(getMedpardStateDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = processError(action);
        state.countyAndSpecialtyOptions = null;
      })
  }
});

/**
 * selectors
 */
export const selectError = (state) => state.medpard.error;
export const selectIsLoading = (state) => state.medpard.isLoading;
export const selectSearchQuery = (state) => state.medpard.searchQuery;
export const selectSearchResults = (state) => state.medpard.searchResults;
export const selectCountyAndSpecialtyOptions = (state) => state.medpard.countyAndSpecialtyOptions;
export const selectAlertMessages = (state) => state.medpard.alertMessages;

export const {
  clearSearch,
  setAlertMessage,
} = medpardSlice.actions;
export default medpardSlice.reducer;
