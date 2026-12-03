const itens = [
      { titulo: "Item 1", descricao: "Descrição do primeiro item." },
      { titulo: "Item 2", descricao: "Detalhes sobre o segundo item." },
      { titulo: "Item 3", descricao: "Informações do terceiro item." }
    ];

    let indiceAtual = 0;
    let animando = false;

    function mudarItem(direcao) {
      // Evita cliques múltiplos durante a animação
      if (animando) return;
      animando = true;

      const conteudo = document.getElementById("conteudo");
      
      // Aplica o efeito de saída conforme a direção do clique
      if (direcao === 1) {
        conteudo.classList.add("saindo-esquerda");
      } else {
        conteudo.classList.add("saindo-direita");
      }

      // Aguarda 250ms (mesmo tempo do CSS) para trocar o texto e voltar
      setTimeout(() => {
        indiceAtual += direcao;

        if (indiceAtual < 0) {
          indiceAtual = itens.length - 1;
        } else if (indiceAtual >= itens.length) {
          indiceAtual = 0;
        }

        document.getElementById("titulo").innerText = itens[indiceAtual].titulo;
        document.getElementById("descricao").innerText = itens[indiceAtual].descricao;

        // Remove a classe para o novo texto aparecer suavemente
        conteudo.classList.remove("saindo-esquerda", "saindo-direita");
        animando = false;
      }, 250);
    }