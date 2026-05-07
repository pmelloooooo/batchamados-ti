import { Injectable } from '@angular/core';

/**
 * Service centralizado para gerenciar chamados e técnicos.
 * Os dados ficam apenas em memória (arrays) enquanto o app está aberto.
 * Compartilhado entre todas as telas via injeção de dependência.
 */
@Injectable({
  providedIn: 'root'
})
export class ChamadosService {

  // Arrays que armazenam os dados em memória
  chamados: any[] = [];
  tecnicos: any[] = [];

  // Contadores para gerar IDs automáticos
  private nextChamadoId: number = 1;
  private nextTecnicoId: number = 1;

  constructor() { }

  // ========================
  // MÉTODOS DE CHAMADOS
  // ========================

  /** Adiciona um novo chamado com ID automático */
  adicionarChamado(chamado: any): void {
    chamado.id = this.nextChamadoId++;
    this.chamados.push(chamado);
  }

  /** Retorna todos os chamados */
  listarChamados(): any[] {
    return this.chamados;
  }

  /** Busca um chamado pelo ID */
  buscarChamadoPorId(id: number): any {
    return this.chamados.find(c => c.id === id);
  }

  /** Exclui um chamado pelo ID */
  excluirChamado(id: number): void {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  /** Atualiza o status e observação de um chamado */
  atualizarStatus(id: number, status: string, observacao: string): void {
    const chamado = this.buscarChamadoPorId(id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  // ========================
  // MÉTODOS DE TÉCNICOS
  // ========================

  /** Adiciona um novo técnico com ID automático */
  adicionarTecnico(tecnico: any): void {
    tecnico.id = this.nextTecnicoId++;
    this.tecnicos.push(tecnico);
  }

  /** Retorna todos os técnicos */
  listarTecnicos(): any[] {
    return this.tecnicos;
  }

  /** Retorna apenas os técnicos com situação 'Ativo' */
  listarTecnicosAtivos(): any[] {
    return this.tecnicos.filter(t => t.situacao === 'Ativo');
  }

  /** Exclui um técnico pelo ID */
  excluirTecnico(id: number): void {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // ========================
  // MÉTODOS DE RESUMO
  // ========================

  /** Retorna o resumo/dashboard com contagens dos chamados */
  getResumo(): any {
    const total = this.chamados.length;
    const abertos = this.chamados.filter(c => c.status === 'Aberto').length;
    const emAtendimento = this.chamados.filter(c => c.status === 'Em atendimento').length;
    const concluidos = this.chamados.filter(c => c.status === 'Concluído').length;
    const cancelados = this.chamados.filter(c => c.status === 'Cancelado').length;

    const baixa = this.chamados.filter(c => c.prioridade === 'Baixa').length;
    const media = this.chamados.filter(c => c.prioridade === 'Média').length;
    const alta = this.chamados.filter(c => c.prioridade === 'Alta').length;
    const urgente = this.chamados.filter(c => c.prioridade === 'Urgente').length;

    return {
      total,
      abertos,
      emAtendimento,
      concluidos,
      cancelados,
      baixa,
      media,
      alta,
      urgente
    };
  }
}
