import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CaronaService } from '../carona.service';

@Component({
  selector: 'app-painel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './painel.component.html'
})
export class PainelComponent implements OnInit {
  caronas: any[] = [];
  novaCarona: any = { origem: '', destino: '', horario: '', vagas: 1, motorista: '' };

  constructor(private service: CaronaService) { }

  ngOnInit(): void { this.carregarCaronas(); }

  carregarCaronas() {
    this.service.listar().subscribe(dados => this.caronas = dados);
  }

  cadastrar() {
    this.service.criar(this.novaCarona).subscribe(() => {
      alert('Carona cadastrada com sucesso!');
      this.carregarCaronas(); 
    });
  }
}