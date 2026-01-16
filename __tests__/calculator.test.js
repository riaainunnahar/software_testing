import { divide } from '../src/calculator.js';

describe('divide', () => {
    test('should correctly handle division with both operands being negative', () => {
        expect(divide(-4, -2)).toBe(2);
    });

    test('should reject attempts to divide by zero with an appropriate error message', () => {
        expect(() => divide(4, 0)).toThrow('Division by zero is not allowed');
    });

    test('should reject NaN as either numerator or denominator', () => {
        expect(() => divide(NaN, 2)).toThrow('Arguments cannot be NaN');
    });

    test('should validate that both operands are numeric types', () => {
        expect(() => divide('2', 3)).toThrow('Both arguments must be numbers');
        expect(() => divide(2, '3')).toThrow('Both arguments must be numbers');
    });

    test('should handle undefined values by throwing an appropriate error', () => {
        expect(() => divide(undefined, 2)).toThrow('Both arguments must be numbers');
        expect(() => divide(2, undefined)).toThrow('Both arguments must be numbers');
    });

    test('should reject null as an invalid input', () => {
        expect(() => divide(2, null)).toThrow('Both arguments must be numbers');
    });

});