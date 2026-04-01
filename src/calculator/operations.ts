import { AngleMode } from '../utils/AngleMode.js';
import { showError } from '../utils/showError.js';

type TypeConstants = {
    [key: string]: {
        value: number;
    };
};

type TypeOperatorsFunctions = {
    [key: string]: {
        precedence: number;
        arity: number;
        execute?: (...args: any[]) => any;
    };
};

const constants: TypeConstants = {
    π: {
        value: Math.PI,
    },
    e: {
        value: Math.E,
    },
};

const operators: TypeOperatorsFunctions = {
    '+': {
        precedence: 5,
        arity: 2,
        execute: (a: number, b: number) => String(a + b),
    },
    '-': {
        precedence: 5,
        arity: 2,
        execute: (a: number, b: number) => String(a - b),
    },
    '*': {
        precedence: 6,
        arity: 2,
        execute: (a: number, b: number) => String(a * b),
    },
    '/': {
        precedence: 6,
        arity: 2,
        execute: (a: number, b: number) =>
            b == 0 ? showError("Can't devide by zero") : String(a / b),
    },
    '%': {
        precedence: 6,
        arity: 2,
        execute: (a: number, b: number) => String(a % b),
    },
    '^': {
        precedence: 8,
        arity: 2,
        execute: (a: number, b: number) => String(Math.pow(a, b)),
    },
    '(': {
        precedence: 1,
        arity: 1,
    },
    ')': {
        precedence: 1,
        arity: 1,
    },
};

const functions: TypeOperatorsFunctions = {
    sin: {
        precedence: 10,
        arity: 1,
        execute: function (a: number, mode: string = AngleMode.deg) {
            let angle = mode === AngleMode.deg ? (a * constants['π']!.value) / 180 : a;
            let sinVal = Math.sin(angle); // in radians
            return sinVal > -1e-7 && sinVal < 1e-7 ? '0' : String(sinVal);
        },
    },
    cos: {
        precedence: 10,
        arity: 1,
        execute: function (a: number, mode: string = AngleMode.deg) {
            let angle = mode === AngleMode.deg ? (a * constants['π']!.value) / 180 : a;
            let cosVal = Math.cos(angle); // in radians
            return cosVal > -1e-7 && cosVal < 1e-7 ? '0' : String(cosVal);
        },
    },
    tan: {
        precedence: 10,
        arity: 1,
        execute: function (a: number, mode: string = AngleMode.deg) {
            let angle = mode === AngleMode.deg ? (a * constants['π']!.value) / 180 : a;
            let cosVal = Math.cos(angle);
            if (cosVal > -1e-7 && cosVal < 1e-7)
                showError('tan value goes infinte');
            return String(Math.tan(angle)); // in radians
        },
    },
    log: {
        precedence: 10,
        arity: 1,
        execute: function (a: number) {
            if (a <= 0) showError('Please enter the valid number');
            return String(Math.log10(a));
        },
    },
    ln: {
        precedence: 10,
        arity: 1,
        execute: function (a: number) {
            if (a <= 0) showError('Please enter the valid number');
            return String(Math.log(a));
        },
    },
    '!': {
        precedence: 9,
        arity: 1,
        execute: function (a: number) {
            if (Math.floor(a) !== a || a <= 0)
                showError('Please enter the natural number');
            let fact = 1;
            for (let i = 2; i <= a; i++) {
                fact *= i;
            }
            return String(fact);
        },
    },
    '√': {
        precedence: 10,
        arity: 1,
        execute: function (a: number) {
            if (a < 0) showError('please enter the valid number');
            return String(Math.sqrt(a));
        },
    },
};

export {
    constants,
    operators,
    functions,
    TypeConstants,
    TypeOperatorsFunctions,
};
