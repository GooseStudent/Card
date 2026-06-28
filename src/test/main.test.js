import { getCardType, isValidLuhn } from '../validator.js';

describe('Карточный валидатор', () => {
    test('определяет типы карт', () => {
        const tests = [
            ['4111111111111111', 'visa'],
            ['341111111111111', 'amex'],
            ['5111111111111111', 'mastercard'],
            ['2200111111111111', 'mir'],
            ['1234567890123456', 'unknown']
        ];
        tests.forEach(([num, type]) => {
            expect(getCardType(num)).toBe(type);
        });
    });

    test('проверяет алгоритм Луна', () => {
        expect(isValidLuhn('4111111111111111')).toBe(true);
        expect(isValidLuhn('4111111111111112')).toBe(false);
        expect(isValidLuhn('4111 1111 1111 1111')).toBe(true);
    });

    test('обрабатывает граничные случаи', () => {
        expect(getCardType('')).toBe('unknown');
        expect(isValidLuhn('')).toBe(false);
        expect(getCardType('   ')).toBe('unknown');  
        expect(getCardType('1')).toBe('unknown');    
    });

    test('определяет Mastercard по диапазону 51-55', () => {
        expect(getCardType('5111111111111111')).toBe('mastercard');
        expect(getCardType('5511111111111111')).toBe('mastercard');
        expect(getCardType('5011111111111111')).not.toBe('mastercard');
    });

    test('определяет Mastercard по диапазону 2221-2720', () => {
        expect(getCardType('2221111111111111')).toBe('mastercard');
        expect(getCardType('2720111111111111')).toBe('mastercard');
        expect(getCardType('2220111111111111')).not.toBe('mastercard');
    });

    test('определяет МИР по диапазону 2200-2204', () => {
        expect(getCardType('2200111111111111')).toBe('mir');
        expect(getCardType('2204111111111111')).toBe('mir');
        expect(getCardType('2205111111111111')).not.toBe('mir');
    });
});