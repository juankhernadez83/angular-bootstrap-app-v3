/* app.module.ts — Req #3 useValue  |  Req #4 useClass  |  Req #5 useExisting */
import { NgModule }                         from '@angular/core';
import { BrowserModule }                    from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule }                 from '@angular/common/http';
import { StoreModule }                      from '@ngrx/store';
import { StoreDevtoolsModule }              from '@ngrx/store-devtools';

import { AppRoutingModule }  from './app-routing.module';
import { taskReducer }       from './store/reducers/task.reducer';
import { voteReducer }       from './store/reducers/vote.reducer';

import { APP_CONFIG, APP_CONFIG_VALUE }                           from './core/tokens';
import { LoggerService, ConsoleLoggerService, FileLoggerService } from './core/logger';

import { AppComponent }       from './app.component';
import { HeaderComponent }    from './components/header/header.component';
import { TaskFormComponent }  from './components/task-form/task-form.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { HomePageComponent }  from './pages/home-page/home-page.component';
import { VotesPageComponent } from './pages/votes-page/votes-page.component';

@NgModule({
  declarations: [
    AppComponent, HeaderComponent, TaskFormComponent,
    LoginPageComponent, HomePageComponent, VotesPageComponent,
  ],
  imports: [
    BrowserModule, FormsModule, ReactiveFormsModule,
    HttpClientModule,
    AppRoutingModule,
    StoreModule.forRoot({ tasks: taskReducer, votes: voteReducer }),
    StoreDevtoolsModule.instrument({ maxAge: 25 })
  ],
  providers: [
    /* Req #3: InjectionToken con useValue */
    { provide: APP_CONFIG,      useValue:    APP_CONFIG_VALUE      },

    /* Req #4: useClass — LoggerService → ConsoleLoggerService */
    { provide: LoggerService,   useClass:    ConsoleLoggerService  },

    /* Req #5: useExisting — FileLoggerService reutiliza instancia de ConsoleLoggerService
               Son compatibles porque ambas heredan de BaseLoggerService (clase Z) */
    ConsoleLoggerService,
    { provide: FileLoggerService, useExisting: ConsoleLoggerService },
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
