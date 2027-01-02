import { Action, createAction, props } from "@ngrx/store";

export const INCREMENT = "[Counter] Increment";
export const DECREMENT = "[Counter] Decrement";

export class IncrementAction implements Action {
    readonly type: string = INCREMENT;

    constructor(public value: number) {}
}

export class DecrementAction implements Action {
    readonly type: string = DECREMENT;
    
    constructor(public value: number) {}
}

export type COUNTER_ACTIONS = IncrementAction | DecrementAction;