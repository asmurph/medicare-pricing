import createBreakpoints from '@mui/system/createTheme/createBreakpoints';

const breakpoints = createBreakpoints({});

export const medpardTheme = {
  themeName: 'light',
  components: {
    MuiTypography: {
      defaultProps: {
        component: 'div'
      },
      variantMapping: {
        h1: 'h1',
        h2: 'h2',
        h3: 'h3',
        h4: 'h4',
        h5: 'h5',
        h6: 'h6',
        subtitle1: 'div',
        subtitle2: 'div',
        body1: 'div',
        body2: 'div',
      },
    },
    OneConnectDatePicker: {
      defaultProps: {
        inputProps: {
          shrink: true
        },
        inputLabelProps: {
          shrink: true
        },
      },
      styleOverrides: {
        root: {
          '& .MuiInputAdornment-positionEnd': {
            top: '50%',
            right: 8,
            position: 'absolute',
            '& .MuiButtonBase-root': {
              padding: '7px',
              '& .MuiSvgIcon-root': {
                color: 'rgba(0, 0, 0, 0.54)'
              }
            }
          }
        }
      }
    },
    OneConnectInput: {
      defaultProps: {
        InputLabelProps: {
          shrink: true,
        },
        InputProps: {
          shrink: 'true'
        }
      }
    },
    OneConnectSelect: {
      placeHolder: true,
      disableUnderline: true
    },
    MuiPickersDay: {
      styleOverrides: {
        root: {
          fontSize: "0.8125rem"
        }
      }
    },
    MuiPickersMonth: {
      styleOverrides: {
        root: {
          '& .Mui-disabled': {
            color: '#ADAEB3 !important'
          }
        }
      },
    },
    MuiPickersToolbarText: {
      styleOverrides: {
        toolbarTxt: {
          letterSpacing: '.5px',
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 2, // square corners
          textTransform: 'none', // removes uppercase transformation
          fontSize: '0.875rem',
          '&.Mui-disabled': {
            opacity: 0.35,
            color: '#ffffff !important',
            backgroundColor: '#686868 !important',
            border: 'none'
          },
        },
        containedPrimary: {
          textTransform: 'none',
          borderRadius: 4,
          width: '90px',
          height: '30px',
          backgroundColor: '#0F72A2',
          fontWeight: 400,
          fontFamily: 'Lato, Helvetica, Arial, sans-serif',
          letterSpacing: '.5px',
          display: 'flex',
          alignItems: 'center',
          boxShadow: 'none',
          '&:hover': { // changes colors for hover state
            backgroundColor: '#0F72A2',
            boxShadow: 'none'
          },
          '& .MuiTypography-button': {
            fontWeight: 400,
            contrastText: '#FFF',
            '&:hover': { // changes colors for hover state
              contrastText: '#FFF',
              boxShadow: 'none'
            },
          },
        },
        containedSecondary: {
          backgroundColor: '#FFF',
          borderRadius: 4,
          height: '30px',
          color: '#0F72A2',
          border: '1px solid #0F72A2',
          letterSpacing: '.5px',
          fontWeight: 400,
          fontFamily: 'Lato, Helvetica, Arial, sans-serif',
          display: 'flex',
          alignItems: 'center',
          boxShadow: 'none',
          '&:hover': { // changes colors for hover state
            backgroundColor: '#FFF',
            boxShadow: 'none'
          },
          '& .MuiTypography-button': {
            fontWeight: 400,
            color: '#0F72A2',
            '&:hover': { // changes colors for hover state
              color: '#0F72A2',
              boxShadow: 'none'
            },
          },
        },
      }
    },
    MuiTable: {
      styleOverrides: {
        root: {
          display: 'table',
          borderCollapse: 'separate',
          borderSpacing: '0 6px',
          fontFamily: 'Lato,Helvetica,Arial,sans-serif'
        }
      }
    },
    MuiTableBody: {
      styleOverrides: {
        root: {
          '& .MuiButtonBase-root': {
            '&.MuiCheckbox-root .MuiSvgIcon-root': {
              color: '#0F72A2'
            }
          },
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        body: {
          // works as min-height for each row
          minHeight: 49,
          '& .MuiCheckbox-root': {
            height: 24,
            width: 24,
            padding: 0,
            justifyContent: 'flex-start'
          },
          '&:first-child': {
            borderRadius: '4px 0px 0px 4px'
          },
          '&:last-child': {
            borderRadius: '0px 4px 4px 0px'
          }
        },
        root: {
          padding: '8px',
          display: 'table-cell',
          alignItems: 'center',
          lineHeight: '1.2',
          '&:only-child': {
            padding: '10px !important'
          },
          '&:first-child': {
            borderRadius: '4px 0px 0px 4px',
            borderLeft: '1px solid lightgrey',
          },
          '&:last-child': {
            borderRadius: '0px 4px 4px 0px',
            borderRight: '1px solid lightgrey',
          },
          borderTop: '1px solid lightgrey',
          borderBottom: '1px solid lightgrey',
          marginTop: '4px',
          marginBottom: '4px',
          '& .MuiInputBase-input': {
            border: '0px',
          }
        },
      }
    },
    MuiTableFooter: {
      styleOverrides: {
        root: {
          marginTop: '0px',
          border: '0px',
          '& .MuiTableRow-root': {
            '&:hover': {
              background: '#FFF'
            }
          }
        }
      }
    },
    MuiTablePagination: {
      styleOverrides: {
        root: {
          border: '0 !important',
          '& .MuiInputBase-input': {
            border: '0px',
            fontSize: '0.75rem'
          },
          '&:only-child': {
            padding: '0 !important'
          },
          '& .Mui-disabled': {
            opacity: 0.6
          },
          '& .MuiSvgIcon-root': {
            color: `#2B2C36 !important`
          },
          '& .MuiTablePagination-input': {
            margin: 0
          }
        },
        displayedRows: {
          display: 'none'
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          display: 'table-row',
          height: 'auto !important',
          fontSize: '0.875rem',
          fontWeight: 400,
          color: '#454545',
          '&:hover': {
            background: '#F5F5F5',
          },
          '& .MuiButtonBase-root': {
            border: '8px'
          },
          '& .MuiTableCell-paddingNone:last-child': {
            padding: '0',
            width: '100%',
          },
        }
      }
    },
    MuiTableHead: { // overriding of MuiTableHead
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': { // table cells,all
            padding: '14px 8px',
            background: '#0F72A2',
            textTransform: 'uppercase',
            fontWeight: 700,
            fontSize: '0.75rem',
            letterSpacing: 1,
            /**
             * removed it since it is conflicting with multi select box
             */
            // padding: '12px 18px',
            color: '#FFF',
            '& .MuiSvgIcon-root': {
              height: '16px',
              color: '#FFF',
            },
            '& .MuiCheckbox-root .MuiSvgIcon-root': {
              height: '1em',
              color: '#FFF',
            },
            '& .MuiTableSortLabel-root': {
              color: '#FFF',
            },
            '& .MuiTableSortLabel-root.MuiTableSortLabel-active': {
              fontStyle: 'italic',
            },
            '& .MuiTableSortLabel-root.Mui-active .MuiTableSortLabel-icon': {
              color: '#FFF',
            },
            '& .MuiCheckbox-root': {
              height: 24,
              width: 24,
              justifyContent: 'start',
              '& .MuiTableSortLabel-icon': {
                display: 'none'
              }
            },
            '&.MuiTableCell-paddingNone': {
              padding: 0
            },
          },
        }
      }
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          '& .MuiSvgIcon-root': {
            color: '#0F72A2'
          },
          '& [class*="MTableToolbar-searchField"]': {
            '& .MuiInput-underline:after': {
              borderBottom: '2px solid #0F72A2'
            }
          },
        }
      }
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontSize: '0.8125rem',
          '& .MuiFormLabel-asterisk': {
            color: '#EB1405',
          },
        }
      }
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          '& .MuiInputLabel-shrink': {
            transform: 'translate(0, 1.5px) scale(1.0)!important',
          }
        }
      }
    },
    MuiTextField: {
      defaultProps: {
        variant: 'standard',
        InputLabelProps: {
          shrink: true,
          disableAnimation: true
        },
        InputProps: {
          shrink: 'true'
        }
      },
      styleOverrides: {
        root: {
          '& .MuiInputBase-input': {
            '&.MuiAutocomplete-input:first-child': {
              padding: '8px 56px 6px 1px',
            },
            position: 'relative',
            fontSize: '0.875rem',
            width: '100%',
            border: 0,
            outline: 0,
            background: 'transparent',
            borderBottom: '1px solid #D5D5D5',
            // Use the system font instead of the default Roboto font.
            fontFamily: [
              'Lato', 'Helvetica', 'Arial', 'sans-serif'
            ].join(','),
            '&:focus': {
              borderColor: 'rgb(4, 108, 188)',
            },
            '&.MuiInputBase-inputMultiline': {
              border: '1px #CCC solid',
              padding: '15px',
              borderRadius: '3px',
            },
          },
          '& .MuiOutlinedInput-notchedOutline': {
            top: '-1px'
          },
          '& .MuiOutlinedInput-notchedOutline legend': {
            display: 'none'
          },
          '& .MuiInputAdornment-positionEnd': {
            top: '50%',
            right: 0,
            position: 'absolute',
            '& .MuiIconButton-root': {
              padding: '7px'
            }
          },
          '& .MuiAutocomplete-input': {
            paddingRight: '24px !important'
          },
          '& .MuiAutocomplete-inputRoot': {
            paddingRight: '0 !important'
          },
          '& .Mui-error input.MuiInput-input': {
            borderColor: '#EB1405',
          },
          '& .Mui-error .MuiInputBase-inputMultiline': {
            borderColor: '#EB1405 !important',
          },
        },
      }
    },
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          color: 'rgb(4, 108, 188)'
        }
      }
    },
    MuiGrid: {
      styleOverrides: {
        root: {
          '& .MuiGrid-spacing-xs-3': {
            [breakpoints.down('lg')]: {
              marginLeft: 'unset',
              marginRight: 'unset'
            }
          }
        }
      }
    }
  },
  typography: {
    fontFamily: 'Lato, Helvetica, Arial, sans-serif',
    fontSize: 16,
    fontWeight: 400,
    htmlFontSize: 16,
    useNextVariants: true,
    h1: {
      fontSize: '6rem',
      fontWeight: 300,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      letterSpacing: -1.5,
      color: '#2B2C36'
    },
    h2: {
      fontSize: '3.75rem',
      fontWeight: 300,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      letterSpacing: -0.5,
      color: '#2B2C36'
    },
    h3: {
      fontSize: '3rem',
      fontWeight: 400,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      letterSpacing: 0,
      color: '#2B2C36'
    },
    h4: {
      fontSize: '2.125rem',
      fontWeight: 400,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      letterSpacing: 0.25,
      color: '#2B2C36'
    },
    h5: {
      fontSize: '1.5rem',
      fontWeight: 400,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      letterSpacing: 0,
      color: '#2B2C36'
    },
    h6: {
      fontSize: '1.25rem',
      fontWeight: 700,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      color: '#2B2C36'
    },

    subtitle2: {
      fontSize: '1rem',
      fontWeight: 700,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      color: '#2B2C36',
      letterSpacing: 0
    },
    subtitle1: {
      fontSize: '0.825rem',
      fontWeight: 700,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      color: '#2B2C36',
      letterSpacing: 0
    },

    body2: {
      fontSize: '1rem',
      fontWeight: 400,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      color: '#2B2C36',
      letterSpacing: 0
    },
    body1: {
      fontSize: '0.875rem',
      fontWeight: 400,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      color: '#2B2C36',
      letterSpacing: 0
    },

    button: {
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      textTransform: 'none'
    },
    caption: {
      fontSize: '0.75rem',
      fontWeight: 400,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      letterSpacing: 0.2,
      color: '#51525D'
    },
    overline: {
      fontSize: '0.875rem',
      fontWeight: 400,
      fontFamily: 'Lato, Helvetica, Arial, sans-serif',
      letterSpacing: 1,
      color: '#51525D'
    }
  },
  tableNoRecords: {
    fontSize: '0.875rem',
    fontWeight: 700,
    fontFamily: 'Lato, Helvetica, Arial, sans-serif',
    [breakpoints.down('lg')]: {
      textAlign: 'left'
    }
  },
  alert: {
    success: {
      background: '#038508',
      color: '#FFF',
      alignItems: 'center',
      '& .MuiSvgIcon-root': {
        color: 'inherit'
      }
    },
    info: {
      background: '#0475CF',
      color: '#FFF',
      alignItems: 'center',
      '& .MuiSvgIcon-root': {
        color: 'inherit'
      }
    },
    warning: {
      background: '#FFC107',
      color: '#FFF',
      alignItems: 'center',
      '& .MuiSvgIcon-root': {
        color: 'inherit'
      }
    },
    error: {
      background: '#E9190B',
      color: '#FFF',
      alignItems: 'center',
      '& .MuiSvgIcon-root': {
        color: 'inherit'
      }
    },
  },
  requiredFields: {
    color: '#EB1405',
    fontSize: '0.75rem'
  },
};
