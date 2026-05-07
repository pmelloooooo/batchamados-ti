import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
  standalone: false,
})
export class DetalhesChamadoPage implements OnInit {
  chamado: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadosService.buscarChamadoPorId(id);
  }

  /** Navega para a tela de atualização de status */
  atualizarStatus() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }

  /** Volta para a lista de chamados */
  voltar() {
    this.router.navigate(['/lista-chamados']);
  }

  /** Retorna a classe CSS da prioridade */
  getPrioridadeClass(prioridade: string): string {
    switch (prioridade) {
      case 'Baixa': return 'prioridade-baixa';
      case 'Média': return 'prioridade-media';
      case 'Alta': return 'prioridade-alta';
      case 'Urgente': return 'prioridade-urgente';
      default: return '';
    }
  }

  /** Retorna a classe CSS do status */
  getStatusClass(status: string): string {
    switch (status) {
      case 'Aberto': return 'status-aberto';
      case 'Em atendimento': return 'status-em-atendimento';
      case 'Concluído': return 'status-concluido';
      case 'Cancelado': return 'status-cancelado';
      default: return '';
    }
  }
}
