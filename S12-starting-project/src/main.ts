import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { HTTP_INTERCEPTORS, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable, InjectionToken } from '@angular/core';


@Injectable()
class LoggingInterceptor implements HttpInterceptor {

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        console.log("[REQUEST OUTGOING]");
        const newReq = req.clone({
            setHeaders: {
                'Authorization': 'Basic sample:ample'
            }
        });
        return next.handle(newReq);
    }

}


bootstrapApplication(AppComponent, {
    providers: [provideHttpClient(
        withInterceptorsFromDi()
    ), {
        provide: HTTP_INTERCEPTORS,
        useClass: LoggingInterceptor,
        multi: true
    }]
}).catch((err) => console.error(err));
