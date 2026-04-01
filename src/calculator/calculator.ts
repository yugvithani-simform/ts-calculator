import { AngleMode } from '../utils/AngleMode.js';
import type Stack from '../utils/stack.js';
import evaluatePostfix from './evaluatePostfix.js';
import postfix from './postfix.js';
import tokenizer from './tokenizer.js';

export default class Calculator {
    #expression = '0';
    #result = '0';
    #angleMode = AngleMode.deg;
    #hasError = false;

    constructor() {}

    get expression() {
        return this.#expression;
    }

    set expression(exp) {
        this.#expression = exp;
    }

    get result() {
        return this.#result;
    }

    set result(res) {
        this.#result = res;
    }

    get angleMode() {
        return this.#angleMode;
    }

    set angleMode(mode) {
        this.#angleMode = mode;
    }

    get hasError() {
        return this.#hasError;
    }

    set hasError(hasError) {
        this.#hasError = hasError;
    }

    addInput(val: string): void {
        this.#expression += val;
    }

    toggleAngleMode(): void {
        this.#angleMode = this.#angleMode === AngleMode.deg ? AngleMode.rad : AngleMode.deg;
    }

    calculate() {
        try {
            let tokens: string[] = tokenizer(this.#expression); // return arr
            let postfixExp: Stack = postfix(tokens); // return stack
            this.#result = evaluatePostfix(postfixExp, this.#angleMode);
            this.#expression = `${this.#result}`;
            this.#hasError = false;
        } catch (e: Error | unknown) {
            this.#expression = (e as Error).message ?? 'Error';
            this.#hasError = true;
        }
    }
}

