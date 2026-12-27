import { computed, inject, Signal } from "@angular/core";
import { CanMatchFn, ResolveFn, Router } from "@angular/router";
import { Task } from "./task/task.model";
import { TasksService } from "./tasks.service";

export const userTasksResolver: ResolveFn<Task[]> = (route, state) => {

    const tasksService = inject(TasksService);
    const tasksOrder = route.queryParamMap.get('tasksOrder') || 'asc';
    const userId = route.paramMap.get('userId');

    return tasksService.allTasks().filter(t => t.userId === userId).sort((a, b) => {
        if (tasksOrder == 'asc')
            return a.dueDate > b.dueDate ? 1 : -1;
        else
            return a.dueDate > b.dueDate ? -1 : 1;
    });
}

export const tasksMatchResolver: CanMatchFn = (route, segments) => {
    // console.log(route);
    // console.log(segments);
    const router = inject(Router);
    const val = Math.random();
    if (val < 0.5)
        return true;
    return router.createUrlTree(['/unauthorised']);
}