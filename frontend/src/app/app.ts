import { Component } from '@angular/core';
import { PainelComponent } from './painel/painel.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PainelComponent],
  templateUrl: './app.html',
})
export class AppComponent {
  title = 'frontend';
}