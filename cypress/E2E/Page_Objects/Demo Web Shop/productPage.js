const productPage = {
    //Déclaration des sélecteurs'
    productTitle: '.product-title a[href="/build-your-own-computer"]',

    processorDropdown: 'select#product_attribute_16_5_4',
    processorOption1: '13',
    processorOption2: '14',

    ramDropdown: 'select#product_attribute_16_6_5',
    ramOption1: '15',
    ramOption2: '16',
    ramOption3: '17',

    hddRadioButton1: 'input#product_attribute_16_3_6_18',
    hddRadioButton2: 'input#product_attribute_16_3_6_19',
       
    osRadioButton1: 'input#product_attribute_16_4_7_44',
    osRadioButton2: 'input#product_attribute_16_4_7_20',
    osRadioButton3: 'input#product_attribute_16_4_7_21',

    softwareCheckbox1: 'input#product_attribute_16_8_8_22',
    softwareCheckbox2: 'input#product_attribute_16_8_8_23',
    softwareCheckbox3: 'input#product_attribute_16_8_8_24',

    quantityInput: 'input#addtocart_16_EnteredQuantity',

    addToCartButton: 'input#add-to-cart-button-16',

    shoppingCartLink: 'li#topcartlink',
    cartItemName: '.product a[href="/build-your-own-computer"]',
    removeFromCartButton: 'input[name="removefromcart"]',
    updateCartButton: 'input[name="updatecart"]'


}
export default productPage;