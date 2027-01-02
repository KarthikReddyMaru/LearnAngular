import { Action } from "@ngrx/store";
import { COUNTER_ACTIONS, INCREMENT } from "./counter.action";

const INITIAL_STATE = 0;

export function counterReducer(state: number = INITIAL_STATE, action: COUNTER_ACTIONS | Action ) {
    if (action.type === INCREMENT)
        return (action as COUNTER_ACTIONS).value + state;
    return state;
}