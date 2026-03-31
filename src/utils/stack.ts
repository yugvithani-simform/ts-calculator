import { showError } from "./showError.js";

export default class Stack{
    #arr: string[] = [];

    push(ele: string): void{
        this.#arr.push(ele);
    }

    pop(): string{
        if(this.#arr.length === 0)
            showError('Error')
        let res = this.#arr.pop() as string;
        return res;
    }

    peek(): string{
        if(this.#arr.length === 0)
            showError('Error')
        let res = this.#arr[this.#arr.length - 1] as string;
        return res;
    }

    toArray(): string[]{
        return this.#arr
    }

    isEmpty(): boolean{
        return !(this.#arr.length)
    }

    doReverse(): void{
        this.#arr.reverse();
    }

    clear(): void{
        this.#arr = [];
    }
}