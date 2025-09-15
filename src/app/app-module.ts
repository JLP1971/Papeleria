import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';

import { App } from './app';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
import { Portfolio } from './pages/portfolio/portfolio';
import { About } from './pages/about/about';
import { Item } from './pages/item/item';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { Search } from './pages/search/search';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    Portfolio,
    About,
    Item,
    Search
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi())
  ],
  bootstrap: [App]
})
export class AppModule { }
