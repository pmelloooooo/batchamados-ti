import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
  standalone: false,
})
export class AtualizarStatusPage implements OnInit {
  chamado: any = null;
  novoStatus: string = '';
  observacao: string = '';

  // Opções de status disponíveis
  statusOptions: string[] = ['Aberto', 'Em atendimento', 'Concluído', 'Cancelado'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastCtrl: ToastController,
    private chamadosService: ChamadosService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadosService.buscarChamadoPorId(id);
    if (this.chamado) {
      this.novoStatus = this.chamado.status;
      this.observacao = this.chamado.observacao || '';
    }
  }

  /** Salva a atualização do status e observação */
  async salvar() {
    if (!this.novoStatus) {
      const toast = await this.toastCtrl.create({
        message: 'Selecione um status.',
        duration: 2000,
        color: 'warning',
        position: 'top'
      });
      await toast.present();
      return;
    }

    // Atualiza no service
    this.chamadosService.atualizarStatus(this.chamado.id, this.novoStatus, this.observacao);

    // Mostra mensagem de sucesso
    const toast = await this.toastCtrl.create({
      message: 'Status atualizado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // Volta para detalhes do chamado
    this.router.navigate(['/detalhes-chamado', this.chamado.id]);
  }

  /** Volta para a página anterior */
  voltar() {
    this.router.navigate(['/detalhes-chamado', this.chamado.id]);
  }
}
