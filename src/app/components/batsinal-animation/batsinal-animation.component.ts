import { Component, EventEmitter, Output, OnInit } from '@angular/core';

/**
 * Componente de animação do Batsinal.
 * Exibe um overlay fullscreen com um feixe de luz e o símbolo do morcego.
 * Emite o evento (done) após a animação terminar (~4 segundos).
 */
@Component({
  selector: 'app-batsinal-animation',
  templateUrl: './batsinal-animation.component.html',
  styleUrls: ['./batsinal-animation.component.scss'],
  standalone: false,
})
export class BatsinalAnimationComponent implements OnInit {
  @Output() done = new EventEmitter<void>();

  ngOnInit() {
    // Após 4 segundos, emite o evento de conclusão
    setTimeout(() => {
      this.done.emit();
    }, 4000);
  }
}
