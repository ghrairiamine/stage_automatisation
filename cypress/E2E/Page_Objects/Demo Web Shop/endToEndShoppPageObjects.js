const endToEndShoppPageObjects = {

    checkBox: 'input#termsofservice',
    checkoutButton: 'button#checkout',

    billingAddressDropdown: 'select#billing-address-select',
    billingAddressOption2: 'New Address',

    firstNameInput: 'input#BillingNewAddress_FirstName', 
    lastNameInput: 'input#BillingNewAddress_LastName',
    emailInput: 'input#BillingNewAddress_Email',
    countryDropdown: 'select#BillingNewAddress_CountryId',
    countryOption: '1',
    stateDropdown: 'select#BillingNewAddress_StateProvinceId',
    stateOption: '1',
    cityInput: 'input#BillingNewAddress_City',
    address1Input: 'input#BillingNewAddress_Address1',
    postalCodeInput: 'input#BillingNewAddress_ZipPostalCode',
    phoneNumberInput: 'input#BillingNewAddress_PhoneNumber',
    billingContinueButton: 'input[onclick="Billing.save()"]',

    shippingAddressDropdown: 'select#shipping-address-select',
    shippingAddressOption: '5213130',
    shippingContinueButton: 'input[onclick="Shipping.save()"]',

    shippingMethodradio: 'input#shippingoption_0',
    shippingMethodContinueButton: 'input[class="button-1 shipping-method-next-step-button"]',

    paymentMetodradio: 'input#paymentmethod_0',
    paymentMethodContinueButton: 'input[class="button-1 payment-method-next-step-button"]',

    paymentInformationMessage: 'tbody tr td p',
    paymentInformationContinueButton: 'input[class="button-1 payment-info-next-step-button"]',

    confirmOrderButton: 'input[value="Confirm"]',

    successMessage: 'div[class="title"] strong',

    logoutButton: '.ico-logout',
    loginButton: '.ico-login',

}
export default endToEndShoppPageObjects