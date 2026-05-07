import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
  standalone: false,
})
export class ListaChamadosPage {

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    public chamadosService: ChamadosService
  ) {}

  /** Retorna a lista de chamados */
  get chamados() {
    return this.chamadosService.listarChamados();
  }

  /** Navega para os detalhes de um chamado */
  verDetalhes(id: number) {
    this.router.navigate(['/detalhes-chamado', id]);
  }

  /** Confirma e exclui um chamado */
  async excluir(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Exclusão',
      message: 'Deseja realmente excluir este chamado? Esta ação não pode ser desfeita.',
      cssClass: 'bat-alert',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            this.chamadosService.excluirChamado(id);
          }
        }
      ]
    });
    await alert.present();
  }

  /** Retorna a classe CSS da prioridade para colorir o badge */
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
