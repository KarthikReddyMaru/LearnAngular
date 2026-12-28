import { Routes } from "@angular/router";
import { NotFoundComponent } from "./shared/not-found/not-found.component";
import { NoTaskComponent } from "./tasks/no-task/no-task.component";
import { UserTasksComponent } from "./users/user-tasks/user-tasks.component";
import { userResolver } from "./users/user-tasks/user-tasks.resolver";
import { tasksRoutes } from "./tasks/tasks.routes";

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
        loadChildren: () => import('../app/tasks/tasks.routes').then(mod => mod.tasksRoutes)
    },
    {
        path: '**',
        component: NotFoundComponent
    }
]