import { Component } from '@angular/core';
import { Child } from '@components/child/child';
import { themeAtom } from '@state';

@Component({
  selector: 'app-root',
  imports: [Child],
  templateUrl: './app.html',
})
export class App {
  theme = themeAtom;
}
