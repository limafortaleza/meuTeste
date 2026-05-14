import { Component, inject, signal } from '@angular/core';
import { GhibliService } from '../../services/ghibli.service';
import { RouterLink, ActivatedRoute } from '@angular/router';
// ActivateRoute para ler a URL

@Component({
  selector: 'app-detalhes',
  imports: [RouterLink], // É para o botão de voltar (para a HOME)
  templateUrl: './detalhes.component.html',
  styleUrl: './detalhes.component.css',
})
export class DetalhesComponent {
  //injeções de dependência:

  private ghibliService = inject(GhibliService);
  private route = inject(ActivatedRoute);

  // Signals tem que ser declaradas novamente pois são exclusivas de cada componente.
  filme = signal<any | null>(null);
  isLoading = signal<boolean>(true);
  mensagemErro = signal<string>('');

  ngOnInit(): void {
    //Lendo o ID que vem na URL que vou pegar através do activeRoute que por sua vez vem da Service - buscarFilmePorId(id)
    const id:string | null= this.route.snapshot.paramMap.get('id');
    console.log(id);

    if (id) {
      this.ghibliService.buscarFilmePorId(id).subscribe({
        next: (dados) => {
          this.filme.set(dados);
          this.isLoading.set(false);

        },
        error: (erro) => {
          this.mensagemErro.set(erro);
          this.isLoading.set(false);
        },
      });
    }
  }
}
