// src/main.server.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../app.component';
import { routes } from '../app.routes';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { ServerModule } from '@angular/platform-server';
import { BrowserModule } from '@angular/platform-browser';

export default bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(BrowserModule, ServerModule),
    provideRouter(routes),
  ],
});
