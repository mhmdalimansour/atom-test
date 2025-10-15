import { Component } from '@angular/core';
import { themeAtom } from '@state';
import { GrandChild } from '../grand-child/grand-child';

@Component({
  selector: 'app-child',
  imports: [GrandChild],
  templateUrl: './child.html',
})
export class Child {
  theme = themeAtom;

  setTheme(newTheme: 'light' | 'dark') {
    themeAtom.set(newTheme);
  }
}
