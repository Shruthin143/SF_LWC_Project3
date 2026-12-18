import { LightningElement } from 'lwc';
import {countryCodeList} from 'c/countryCodeList';
import currencyConverterAssets from '@salesforce/resourceUrl/currencyConverterAssets';

export default class CurrencyConverter extends LightningElement {
    currencyImage = currencyConverterAssets + '/currencyConverterAssets/currency.svg';
    countryList = countryCodeList;
    countryFrom="USD";
    countryTo="EUR";
    handleChange(event){
        const {name, value} = event.target;
        console.log('name: ', name);
        console.log('value: ', value);
        this[name] = value;  //ideally we can check if name is either countryFrom or countryTo and then assign value to it. 
                            //But here we are using dynamic property assignment which is a good practice to avoid writing multiple 
                            // if conditions and remember this is a class and an object so we can use this[name] 
                            // to assign value to the property with the name stored in the variable name.
        
    }
}