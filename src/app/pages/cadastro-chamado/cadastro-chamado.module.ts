import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CadastroChamadoPage } from './cadastro-chamado.page';
import { BatsinalAnimationComponent } from '../../components/batsinal-animation/batsinal-animation.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: CadastroChamadoPage }])
  ],
  declarations: [CadastroChamadoPage, BatsinalAnimationComponent]
})
export class CadastroChamadoPageModule {}
