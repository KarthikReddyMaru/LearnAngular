import { bootstrapApplication } from '@angular/platform-browser';

import { HttpEvent, HttpEventType, HttpHandlerFn, HttpRequest, provideHttpClient, withInterceptors } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AppComponent } from './app/app.component';



function authInterceptorFn(req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> {
    console.log("[ADDED AUTH]");
    const newReq = req.clone({
        setHeaders: {
            'Authorization': 'Basic sample:ample'
        }
    });
    return next(newReq).pipe(tap({
        next: (event) => {
            console.log('[AUTH] OTHER EVENTS', event.type);
            if (event.type === HttpEventType.Response)
                console.log("[AUTH INTERCEPTOR PIPE]");
        }
    }));
}

function logInterceptorFn(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<any>> {
    console.log('[LOG] REQUEST OUTGOING');
    return next(req).pipe(tap({
        next: (event) => {
            console.log('[LOG] Response ', event.type);
        }
    }));
}

bootstrapApplication(AppComponent, {
    providers: [provideHttpClient(
        withInterceptors([authInterceptorFn, logInterceptorFn])
    )]
}).catch((err) => console.error(err));
