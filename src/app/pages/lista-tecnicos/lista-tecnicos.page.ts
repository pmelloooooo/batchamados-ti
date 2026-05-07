import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  standalone: false,
})
export class ListaTecnicosPage {

  constructor(
    private alertCtrl: AlertController,
    public chamadosService: ChamadosService
  ) {}

  /** Retorna a lista de técnicos */
  get tecnicos() {
    return this.chamadosService.listarTecnicos();
  }

  /** Confirma e exclui um técnico */
  async excluir(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Exclusão',
      message: 'Deseja realmente excluir este técnico?',
      cssClass: 'bat-alert',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            this.chamadosService.excluirTecnico(id);
          }
        }
      ]
    });
    await alert.present();
  }
}
