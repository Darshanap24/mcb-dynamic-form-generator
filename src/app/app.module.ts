import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { FormlyModule } from '@ngx-formly/core';
import { McbWebUiModule } from 'mcb-web-ui';
import { FormlySelectModule } from "@ngx-formly/core/select";
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { InputBaseComponent } from './input-base/input-base.component';

@NgModule({
  declarations: [
    AppComponent,
    InputBaseComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    McbWebUiModule,
    FormlyModule.forRoot({
      types: [
        { name: 'input', component: InputBaseComponent },
        { name: 'select', component: InputBaseComponent },
        { name: 'radio', component: InputBaseComponent },
        { name: 'textarea', component: InputBaseComponent },
      ],
    }),
    FormlySelectModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
