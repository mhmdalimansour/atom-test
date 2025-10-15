import { Component } from '@angular/core';
import { themeAtom } from '@state';

@Component({
  selector: 'app-grand-child',
  imports: [],
  templateUrl: './grand-child.html',
})
export class GrandChild {
  theme = themeAtom;

  toggleTheme() {
    themeAtom.update((current) => (current === 'light' ? 'dark' : 'light'));
  }
}
