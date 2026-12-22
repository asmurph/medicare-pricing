/* eslint-disable quote-props */
export default Object.freeze({
  medpard: {
    page: {
      title: 'Medicare Participation Physicians/Suppliers Directory Search',
      meta: {
        name: 'Medicare Participation Physicians/Suppliers Directory Search',
        content: 'Medicare Participation Physicians/Suppliers Directory Search'
      },
      header: 'Medicare Participation Physicians/Suppliers Directory Search',
      breadcrumb: {
        config: ['Medicare Participation Physicians/Suppliers Directory Search'],
        currentPage: 'Medicare Participation Physicians/Suppliers Directory Search'
      },
      pageInstructions: {
        // instrText: 'The Medicare Participation Physicians/Suppliers Directory (MEDPARD) contains the names, addresses, telephone numbers and specialties of Medicare Participating physicians and suppliers. Note the directory does not list individual physicians/non-physician practitioners who are reassigning benefits to a group/employer; only the group/employer information is available. Also, in accordance with instruction issued by the Centers for Medicare and Medicaid Services (CMS), most group practices are enrolled as "multi-specialty" and are therefore listed under the "Clinic/Group Practice" specialty selection. Medicare participating physicians and suppliers have agreed to accept assignment on all Medicare claims for covered items and services. The information available is based on 2025 participation data. Also available is a list of <a href = "https://www.cms.gov/Outreach-and-Education/Medicare-Learning-Network-MLN/MLNProducts/downloads/rhclistbyprovidername.pdf">Rural Health Clinics</a> that have contracted with the Centers for Medicare & Medicaid Services. Rural Health Clinics agree to accept payment by the Medicare program as full payment for their services, except for the applicable deductible and coinsurance amounts for which the beneficiary is responsible.',
      
       infoWithLink: {        
        textStart: 'The Medicare Participation Physicians/Suppliers Directory (MEDPARD) contains the names, addresses, telephone numbers and specialties of Medicare Participating physicians and suppliers. Note the directory does not list individual physicians/non-physician practitioners who are reassigning benefits to a group/employer; only the group/employer information is available. Also, in accordance with instruction issued by the Centers for Medicare and Medicaid Services (CMS), most group practices are enrolled as "multi-specialty" and are therefore listed under the "Clinic/Group Practice" specialty selection. Medicare participating physicians and suppliers have agreed to accept assignment on all Medicare claims for covered items and services. The information available is based on 2026 participation data. Also available is a list of ',
        link: {
          linkLabel: 'Rural Health Clinics',
          hyperLink: 'https://www.cms.gov/Outreach-and-Education/Medicare-Learning-Network-MLN/MLNProducts/downloads/rhclistbyprovidername.pdf',
        },
        textEnd: ' that have contracted with the Centers for Medicare & Medicaid Services. Rural Health Clinics agree to accept payment by the Medicare program as full payment for their services, except for the applicable deductible and coinsurance amounts for which the beneficiary is responsible.',
      }  
      }
    },
    searchUI: {
      form: {
        title: 'Search',
        stateId: {
          label: 'State Code',
          errors: {
            required: 'Select state'
          },
          options: {
                JH: [
                    { label: 'Select a state', value: '' },
                    { label: 'Arkansas', value: 'AR' },
                    { label: 'Colorado', value: 'CO' },
                    { label: 'Louisiana', value: 'LA' },
                    { label: 'Mississippi', value: 'MS' },
                    { label: 'New Mexico', value: 'NM' },
                    { label: 'Oklahoma', value: 'OK' },
                    { label: 'Texas', value: 'TX' }
                    ],
                JL: [
                    { label: 'Select a state', value: '' },
                    { label: 'Delaware', value: 'DE' },
                    { label: 'Pennsylvania', value: 'PA' },
                    { label: 'DC Metro', value: 'DC' },
                    { label: 'Maryland', value: 'MD' },
                    { label: 'New Jersey', value: 'NJ' }
                    ]                  
        },
      },
        countyId: {
          label: 'County',
          ariaLabel: 'Select county',
          buttonAriaLabel: 'Select county',
          errors: {
            required: 'County is required'
          }
        },
        specialtyId: {
          label: 'Specialty',
          ariaLabel: 'Select Specialty',
          buttonAriaLabel: 'Select Specialty',
          errors: {
            required: 'Specialty is required'
          }
        },
        submitButton: {
          label: 'Submit'
        },
        clearButton: {
          label: 'Reset'
        },
      },
    },
    searchResults: {
      table: {
        columnHeaders: {
          providerName: 'Name',
          addressLine: 'Address',
          address2: 'Address 2',
          city: 'City',
          state: 'State',
          zipcode: 'Zip code',
          contactNumber: 'Contact Number'
        },
        noRecordsFound: 'No records found for given search criteria',
        noRecords: 'No records to display'
      }
    }
  },
  alertMessages: {
    noRecords: 'No records found for given search criteria',
    somethingWentWrong: 'Your request cannot be processed at this time. Please retry again.',
  }
});
