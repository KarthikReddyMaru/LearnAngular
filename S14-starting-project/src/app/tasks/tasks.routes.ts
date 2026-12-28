import { Routes } from "@angular/router";
import { NewTaskComponent } from "./new-task/new-task.component";
import { newTaskDeactivateResolver } from "./new-task/new-task.resolver";
import { tasksMatchResolver, userTasksResolver } from "./tasks.resolver";

export const tasksRoutes: Routes = [
    {
        path: 'tasks',
        loadComponent: () => import('../tasks/tasks.component').then(mod => mod.TasksComponent),
        data: {
            'msg': 'Hello'
        },
        resolve: {
            'userTasks': userTasksResolver
        },
        runGuardsAndResolvers: 'always',
        title: 'Tasks',
        canMatch: [tasksMatchResolver]
    },
    {
        path: 'tasks/new',
        component: NewTaskComponent,
        canDeactivate: [newTaskDeactivateResolver]
    }
]