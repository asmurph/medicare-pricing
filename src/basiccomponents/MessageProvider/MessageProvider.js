import { object, node, string } from 'prop-types';
import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router';
import isEmpty from 'lodash/isEmpty';
import { MessageContext } from '../Context';

function MessageProvider({
  messages,
  children,
  urlParamKey
}) {
  const urlLocation = useLocation();
  const requestedLang = new URLSearchParams(urlLocation.search).get(urlParamKey)?.toLowerCase();
  const requestedMessages = messages[requestedLang] || messages?.en;
  const [message, setMessage] = useState(requestedMessages);

  useEffect(() => {
    const storedLang = sessionStorage.getItem('lang');
    let lang = null;
    if (!isEmpty(requestedLang) && (isEmpty(storedLang) || storedLang !== requestedLang)) {
      lang = requestedLang.toLowerCase();
    } else if (!isEmpty(storedLang)) {
      lang = storedLang.toLowerCase();
    } else {
      lang = 'en';
    }

    const langKeys = Object.keys(messages);
    if (!langKeys?.includes(lang)) {
      lang = 'en'
      // throw new Error('requested language does not exist in messages');
    }
    sessionStorage.setItem('lang', lang);
    setMessage(messages[lang]);
  }, [messages, urlParamKey]);

  const value = useMemo(() => {
    window.medpardUiMessages = message;
    return message;
  }, [message]);

  return (
    <MessageContext.Provider value={value}>
      {children}
    </MessageContext.Provider>
  );
}

MessageProvider.propTypes = {
  messages: object.isRequired,
  children: node.isRequired,
  urlParamKey: string
};

export default MessageProvider;
