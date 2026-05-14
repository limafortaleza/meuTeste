import { Component, computed, inject, signal } from '@angular/core';
import { GhibliService } from '../../services/ghibli.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-galeria',
  imports: [RouterLink],
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.css',
})
export class FilmesComponent {
  //Injetando a service:

  private ghibliService = inject(GhibliService);

  //criando os controles de signal

  isLoading = signal<boolean>(true);

  listaFilmes = signal<any[]>([]); //signal da lista de filmes toda

  mensagemErro = signal<string>('');

  //Signal para guardar o que o usuário digita:

  termoBusca = signal<string>('');

  // Signal Computado! Ele "escuta" o termoBusca e a listaFilmes.
  // Se qualquer um mudar, ele refaz o filtro sozinho.

  filmeFiltrado = computed(() => {
    const termo = this.termoBusca().toLocaleLowerCase();
    // Filtra a lista original retornando apenas os filmes que contêm o texto no título
    return this.listaFilmes().filter((filme) =>
      filme.title.toLocaleLowerCase().includes(termo),
    );
  });

  ngOnInit(): void {
    if (this.ghibliService) {
      this.ghibliService.exibirFilmes().subscribe({
        next: (filme) => {
          this.listaFilmes.set(filme);
          this.isLoading.set(false);
          console.log('oi2');
        },
        error: (erro) => {
          this.mensagemErro.set(erro);
          this.isLoading.set(false);
        },
      });
    }
  }

  // Função para atualizar o signal quando o utilizador digitar no HTML
  atualizarBusca(evento: Event) {
    const elemento = evento.target as HTMLInputElement;
    this.termoBusca.set(elemento.value);
  }
}
