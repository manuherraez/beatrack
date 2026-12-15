var firstName = document.getElementById('first-name');
var lastName = document.getElementById('last-name');
var countryCode = document.getElementById('country-code');
var phone = document.getElementById('phone');
var email = document.getElementById('email');
var message = document.getElementById('message');
// Track the previous prefix so changing countries preserves the entered number.
var previousCountryCode = countryCode.value;

phone.value = previousCountryCode + ' ';

countryCode.addEventListener('change', function () {
    var currentValue = phone.value.trim();
    var newCountryCode = countryCode.value;

    if (currentValue === '' || currentValue === previousCountryCode) {
        phone.value = newCountryCode + ' ';
    } else if (currentValue.startsWith(previousCountryCode)) {
        phone.value = newCountryCode + ' ' + currentValue.substring(previousCountryCode.length).trim();
    } else {
        phone.value = newCountryCode + ' ' + currentValue;
    }

    previousCountryCode = newCountryCode;
    phone.focus();
});

function validateForm(){
    // Stop at the first missing field and let the user know what needs attention.
    if (firstName.value.length === 0) {
        alert('Please enter your first name.');
        return false;
    }
    if (lastName.value.length === 0) {
        alert('Please enter your last name.');
        return false;
    }
    if (countryCode.value.length === 0) {
        alert('Please select your country code.');
        return false;
    }
    var phoneNumber = phone.value.replace(countryCode.value, '').replace(/\D/g, '');
    if (phoneNumber.length === 0) {
        alert('Please enter your phone number.');
        return false;
    }
    if (email.value.length === 0) {
        alert('Please enter your email.');
        return false;
    }
    if (message.value.length === 0) {
        alert('Please enter your message.');
        return false;
    }
    return true;
}

document.getElementById("boton").addEventListener("click", submitForm);
function submitForm() {
    if (validateForm()) {
        alert('¡The form has been submitted :)!');
        document.getElementById("contact-form").reset();
    }
}