import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  standalone: false,
})
export class CadastroTecnicoPage {
  nome: string = '';
  especialidade: string = '';
  contato: string = '';
  situacao: string = 'Ativo';

  // Opções de especialidade
  especialidades: string[] = ['Hardware', 'Software', 'Rede', 'Impressora', 'Sistema interno', 'Outros'];

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    private chamadosService: ChamadosService
  ) {}

  /** Salva o técnico após validação */
  async salvar() {
    if (!this.nome.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe o nome do técnico.');
      return;
    }
    if (!this.especialidade) {
      this.mostrarAlerta('Campo obrigatório', 'Selecione a especialidade.');
      return;
    }
    if (!this.contato.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe o contato do técnico.');
      return;
    }

    const tecnico = {
      nome: this.nome.trim(),
      especialidade: this.especialidade,
      contato: this.contato.trim(),
      situacao: this.situacao
    };

    this.chamadosService.adicionarTecnico(tecnico);

    const toast = await this.toastCtrl.create({
      message: 'Técnico cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    this.router.navigate(['/lista-tecnicos']);
  }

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
