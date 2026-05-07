import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false,
})
export class MenuPage {

  // Opções do menu principal com ícones e rotas
  menuItems = [
    { title: 'Ligar Batsinal', subtitle: 'Cadastrar Chamado', icon: 'flash-outline', route: '/cadastro-chamado', color: '#d4a017' },
    { title: 'Chamados', subtitle: 'Lista de Chamados', icon: 'list-outline', route: '/lista-chamados', color: '#0e4d92' },
    { title: 'Novo Técnico', subtitle: 'Cadastrar Técnico', icon: 'person-add-outline', route: '/cadastro-tecnico', color: '#1e6fc2' },
    { title: 'Técnicos', subtitle: 'Lista de Técnicos', icon: 'people-outline', route: '/lista-tecnicos', color: '#3a7bd5' },
    { title: 'Painel', subtitle: 'Resumo dos Chamados', icon: 'stats-chart-outline', route: '/resumo', color: '#2fdf75' },
    { title: 'Sobre', subtitle: 'Sobre o Aplicativo', icon: 'information-circle-outline', route: '/sobre', color: '#6a7080' },
  ];

  constructor(
    private router: Router,
    public chamadosService: ChamadosService
  ) {}

  /** Navega para a rota do item selecionado */
  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  /** Sai do sistema e volta para o login */
  sair() {
    this.router.navigate(['/login']);
  }
}
