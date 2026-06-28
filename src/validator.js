export function getCardType(number) {
    const cleanNumber = number.replace(/\s/g, '');
    
    if (cleanNumber.length === 0) return 'unknown';
    
    if (cleanNumber.startsWith('4')) return 'visa';
    if (cleanNumber.startsWith('34') || cleanNumber.startsWith('37')) return 'amex';
    if (cleanNumber.startsWith('35')) return 'jcb';
    if (cleanNumber.startsWith('30') || cleanNumber.startsWith('36') || 
        cleanNumber.startsWith('38') || cleanNumber.startsWith('39')) return 'diners';
    
    const firstTwo = parseInt(cleanNumber.substring(0, 2));
    if (firstTwo >= 51 && firstTwo <= 55) return 'mastercard';
    
    const firstFour = parseInt(cleanNumber.substring(0, 4));
    if (firstFour >= 2221 && firstFour <= 2720) return 'mastercard';
    if (firstFour >= 2200 && firstFour <= 2204) return 'mir';
    
    return 'unknown';
}

export function isValidLuhn(number) {
    const clean = number.replace(/\s/g, '');
    if (clean.length < 2) return false;
    
    const digits = clean.split('').map(Number);
    const parity = digits.length % 2;
    let sum = 0;
    
    for (let i = 0; i < digits.length - 1; i++) {
        const position = i + 1;
        if (position % 2 === parity) {
            sum += digits[i];
        } else {
            let doubled = digits[i] * 2;
            sum += doubled > 9 ? doubled - 9 : doubled;
        }
    }
    
    const lastDigit = digits[digits.length - 1];
    const expectedDigit = (10 - (sum % 10)) % 10;
    return lastDigit === expectedDigit;
}