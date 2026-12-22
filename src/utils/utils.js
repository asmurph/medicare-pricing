import React from 'react';
import { isEmpty } from 'lodash';
import moment from 'moment';

export const convertToREM = (pixelValue, root = 16) => `${(pixelValue / root)}rem`;


export const sanitizeObject = (obj) => (
  JSON.parse(JSON.stringify(obj, (k, v) => {
    if (isEmpty(v)) {
      return undefined;
    }

    if (typeof v === 'string') {
      return v.trim();
    }
    return v;
  }))
);

export const getJurisdiction = () => {
  const jurisdiction = sessionStorage.getItem('jurn');
  let key = "JN";
  if (jurisdiction?.includes("JH")) {
    key = "JH"
  } else if (jurisdiction?.includes("JL")) {
    key = "JL"
  }
  return key;
}