import { Routes } from "@angular/router";
import { NoTaskComponent } from "./tasks/no-task/no-task.component";
import { UserTasksComponent } from "./users/user-tasks/user-tasks.component";
import { TasksComponent } from "./tasks/tasks.component";
import { NewTaskComponent } from "./tasks/new-task/new-task.component";
import { tasksMatchResolver, userTasksResolver } from "./tasks/tasks.resolver";
import { userResolver } from "./users/user-tasks/user-tasks.resolver";
import { NotFoundComponent } from "./shared/not-found/not-found.component";
import { newTaskDeactivateResolver } from "./tasks/new-task/new-task.resolver";

export const routes: Routes = [
    {
        path: '',
        component: NoTaskComponent
    },
    {
        path: 'users/:userId',
        component: UserTasksComponent,
        resolve: {
            'user': userResolver
        },
        children: [
            {
                path: 'tasks',
                component: TasksComponent,
                data: {
                    'msg': 'Hello'
                },
                resolve: {
                    'userTasks': userTasksResolver 
                },
                runGuardsAndResolvers: 'paramsOrQueryParamsChange',
                title: 'Tasks',
                canMatch: [tasksMatchResolver]
            },
            {
                path: 'tasks/new',
                component: NewTaskComponent,
                canDeactivate: [newTaskDeactivateResolver]
            }
        ]
    },
    {
        path: '**',
        component: NotFoundComponent
    }
]