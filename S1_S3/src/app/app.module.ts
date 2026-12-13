import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { App } from "./app.component";
import { HeaderComponent } from "./header/header.component";
import { TasksModule } from "./tasks/tasks.module";
import { UserComponent } from "./user/user.component";

@NgModule({
    declarations: [App, HeaderComponent],
    imports: [BrowserModule, UserComponent, TasksModule],
    bootstrap: [App]
})
export class AppModule {}