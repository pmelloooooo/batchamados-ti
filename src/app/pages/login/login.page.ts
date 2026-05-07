import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  usuario: string = '';
  senha: string = '';

  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  /** Valida login: apenas verifica se ambos os campos estão preenchidos */
  async login() {
    if (this.usuario.trim() && this.senha.trim()) {
      this.router.navigate(['/menu']);
    } else {
      const alert = await this.alertCtrl.create({
        header: 'Acesso Negado',
        message: 'Preencha usuário e senha para acessar o Batcomputador.',
        buttons: ['OK'],
        cssClass: 'bat-alert'
      });
      await alert.present();
    }
  }
}
