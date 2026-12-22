/* eslint-disable quote-props */
export default Object.freeze({
  alertMessages: {
    somethingWentWrong:
      'Your request cannot be processed at this time. Please retry again.',
    notAvailable:
      'Service is not available at this time. Please try again after sometime.',
  },
  errorPage: {
    page: {
      title: 'Error',
      meta: {
        name: 'Error',
        content: 'Error',
      },
    },
    content: {
      headline: 'Error Occurred',
      preLinkText: 'Sorry, an error has occurred. Please',
      linkLabel: 'click here',
      postLinkText: 'to go to the home page.',
    },
  },
  pageNotFound: {
    page: {
      title: 'Page Not Found',
      meta: {
        name: 'Page Not Found',
        content: 'Page Not Found',
      },
    },
    content: {
      headline: 'Page Not Found',
      preLinkText: "Sorry, the page you're looking for was not found. Please",
      linkLabel: 'click here',
      postLinkText: 'to go to homepage.',
    },
  },
  searchInfo: {
    header: 'Instructions',
    requiredField: '* Required Field'
  },
  searchUI: {
    form: {
      submitButton: {
        label: 'Search'
      },
      clearButton: {
        label: 'Clear'
      },
    },
  },
});
