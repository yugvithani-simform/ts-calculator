import { showError } from '../utils/showError.js';
import Stack from '../utils/stack.js';
import { operators, functions, TypeOperatorsFunctions } from './operations.js';

export default function evaluatePostfix(stack: Stack, angleMode: string) {
    let outputStack = new Stack();
    stack.doReverse();
    while (!stack.isEmpty()) {
        if (!isNaN(Number(stack.peek()))) {
            outputStack.push(stack.pop());
        } else {
            let op2 = Number(outputStack.pop());

            type GetValueType<T> =
                T extends Record<string, infer R> ? R : never;
            let currOperation: GetValueType<TypeOperatorsFunctions> =
                (functions[stack.peek() as keyof typeof functions] ??
                    operators[stack.peek() as keyof typeof operators])!;
            stack.pop();
            if (currOperation.arity === 2) {
                let op1 = Number(outputStack.pop());
                if ('execute' in currOperation)
                    outputStack.push(currOperation.execute(op1, op2));
            } else if (currOperation.arity === 1) {
                if ('execute' in currOperation)
                    outputStack.push(currOperation.execute(op2, angleMode));
            }
        }
    }
    if (['undefined', 'NaN', 'null'].includes(outputStack.peek()))
        showError('Error');
    return outputStack.pop();
}
