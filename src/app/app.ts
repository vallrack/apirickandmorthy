import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { CharacterList } from './components/character-list/character-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, CharacterList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('API_Rick_And_Morthy');
}
