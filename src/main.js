import './style.css';

import { getCardType, isValidLuhn } from './validator.js';

if (typeof document !== 'undefined' && document.getElementById) {
    const cardInput = document.getElementById('card-input');
    const validateBtn = document.getElementById('card-button');
    const cardIcons = document.querySelectorAll('.img-cards');

    function highlightCard(type) {
        cardIcons.forEach(icon => {
            icon.classList.remove('active');
        });
        if (type !== 'unknown') {
            const targetIcon = document.querySelector(`.img-cards[data-type="${type}"]`);
            if (targetIcon) {
                targetIcon.classList.add('active');
            }
        }
    }

    function handleInput() {
        const number = cardInput.value;
        const cardType = getCardType(number);
        highlightCard(cardType);
    }

    cardInput.addEventListener('input', handleInput);

    validateBtn.addEventListener('click', function() {
        const number = cardInput.value;
        const isValid = isValidLuhn(number);
        const resultElement = document.getElementById('validation-result');
        if (isValid) {
            resultElement.textContent = 'Карта валидна';
            resultElement.style.color = 'green';
        } else {
            resultElement.textContent = 'Неверный номер';
            resultElement.style.color = 'red';
        }
    });
}

export { getCardType, isValidLuhn };