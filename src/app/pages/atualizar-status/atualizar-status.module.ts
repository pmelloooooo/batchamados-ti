import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { AtualizarStatusPage } from './atualizar-status.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: AtualizarStatusPage }])
  ],
  declarations: [AtualizarStatusPage]
})
export class AtualizarStatusPageModule {}
