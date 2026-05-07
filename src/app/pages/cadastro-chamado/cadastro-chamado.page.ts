import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
  standalone: false,
})
export class CadastroChamadoPage {

  // Campos do formulário
  solicitante: string = '';
  setor: string = '';
  titulo: string = '';
  descricao: string = '';
  prioridade: string = '';
  dataAbertura: string = '';
  tecnico: string = '';

  // Controle da animação
  mostrarBatsinal: boolean = false;

  // Opções de prioridade
  prioridades: string[] = ['Baixa', 'Média', 'Alta', 'Urgente'];

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    public chamadosService: ChamadosService
  ) {
    // Preenche a data de abertura com a data atual
    this.dataAbertura = new Date().toISOString().split('T')[0];
  }

  /** Retorna a lista de técnicos ativos para o select */
  get tecnicosAtivos() {
    return this.chamadosService.listarTecnicosAtivos();
  }

  /** Salva o chamado após validação */
  async salvar() {
    // Validações obrigatórias
    if (!this.solicitante.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe o nome do solicitante.');
      return;
    }
    if (!this.titulo.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe o título do chamado.');
      return;
    }
    if (!this.descricao.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe a descrição do problema.');
      return;
    }
    if (!this.prioridade) {
      this.mostrarAlerta('Campo obrigatório', 'Selecione a prioridade.');
      return;
    }
    if (!this.tecnico) {
      this.mostrarAlerta('Campo obrigatório', 'Selecione o técnico responsável.');
      return;
    }

    // Monta o objeto chamado
    const chamado = {
      solicitante: this.solicitante.trim(),
      setor: this.setor.trim(),
      titulo: this.titulo.trim(),
      descricao: this.descricao.trim(),
      prioridade: this.prioridade,
      dataAbertura: this.dataAbertura,
      tecnico: this.tecnico,
      status: 'Aberto',
      observacao: ''
    };

    // Adiciona no service
    this.chamadosService.adicionarChamado(chamado);

    // Exibe a animação do Batsinal
    this.mostrarBatsinal = true;
  }

  /** Callback quando a animação do Batsinal termina */
  onBatsinalDone() {
    this.mostrarBatsinal = false;
    this.router.navigate(['/lista-chamados']);
  }

  /** Exibe alerta de validação */
  async mostrarAlerta(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: ['OK'],
      cssClass: 'bat-alert'
    });
    await alert.present();
  }
}
