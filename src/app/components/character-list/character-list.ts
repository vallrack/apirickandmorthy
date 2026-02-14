import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 Importante para el *ngFor
import { CharacterService } from '../../services/character'; // 👈 Ruta a tu servicio

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule], // 👈 Agrégalo aquí
  templateUrl: './character-list.html',
  styleUrl: './character-list.css',
})
export class CharacterList implements OnInit {
  personajes: any[] = [];

  constructor(private characterService: CharacterService) {}

  ngOnInit(): void {
    this.characterService.getCharacters().subscribe((data) => {
      this.personajes = data.results;
    });
  }
}