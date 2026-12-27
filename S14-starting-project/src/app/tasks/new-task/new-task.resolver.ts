import { CanDeactivateFn } from "@angular/router";
import { NewTaskComponent } from "./new-task.component";

export const newTaskDeactivateResolver: CanDeactivateFn<NewTaskComponent> = (component) => {
    if (component.isSubmittingTheForm) return true;
    if (component.enteredTitle() || component.enteredSummary() || component.enteredDate()) {
        return window.confirm('Unsaved data, you sure?');
    }
    return true;
}