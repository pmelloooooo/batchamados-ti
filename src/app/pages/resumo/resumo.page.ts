import { Component } from '@angular/core';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: false,
})
export class ResumoPage {

  constructor(public chamadosService: ChamadosService) {}

  /** Retorna o resumo calculado dos chamados */
  get resumo() {
    return this.chamadosService.getResumo();
  }
}
