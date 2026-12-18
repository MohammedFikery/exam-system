import { TranslatePipe } from '@ngx-translate/core';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { NgxSpinnerComponent } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  imports: [TranslatePipe, RouterOutlet, NgxSpinnerComponent],
  templateUrl: './app.html',
})
export class App {}
