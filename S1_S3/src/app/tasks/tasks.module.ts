import { NgModule } from "@angular/core";
import { TaskComponent } from "./task/task.component";
import { AddTaskComponent } from "./add-task/add-task.component";
import { SharedModule } from "../shared/shared.module";
import { FormsModule } from "@angular/forms";
import { DatePipe } from "@angular/common";
import { TasksComponent } from "./tasks.component";

@NgModule({
    declarations: [TasksComponent, TaskComponent, AddTaskComponent],
    imports: [SharedModule, FormsModule, DatePipe],
    exports: [TasksComponent, TaskComponent, AddTaskComponent]
})
export class TasksModule {
    
}