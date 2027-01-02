import { Action } from "@ngrx/store";

export const INCREMENT = "[Counter] Increment";

export class IncrementAction implements Action {
    readonly type: string = INCREMENT;

    constructor(public value: number) {}
}

export type COUNTER_ACTIONS = IncrementAction;