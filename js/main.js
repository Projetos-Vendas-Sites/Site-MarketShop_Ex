// ===== Menu do celular =====
var botaoMenu = document.querySelector(".menu-botao");
var menu = document.querySelector("#menu");

botaoMenu.addEventListener("click", function () {
  var estaAberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", estaAberto);
});


// ===== Cardápio e pedido (só na página do cardápio) =====
var listaItens = document.querySelector("#lista-itens");

if (listaItens) {

  // Os itens do cardápio ficam aqui. Para mudar nome, preço ou descrição, edite esta lista.
  var itens = [
    { nome: "Esfiha aberta de carne", descricao: "Carne moída temperada com especiarias.", preco: 9.5, categoria: "Esfihas" },
    { nome: "Esfiha aberta de queijo", descricao: "Queijo derretido sobre massa fina.", preco: 9, categoria: "Esfihas" },
    { nome: "Esfiha de zaatar", descricao: "Zaatar com azeite e tomate.", preco: 8.5, categoria: "Esfihas" },
    { nome: "Esfiha fechada de frango", descricao: "Frango desfiado com requeijão.", preco: 10, categoria: "Esfihas" },

    { nome: "Kibe frito", descricao: "Trigo e carne, recheado com queijo.", preco: 8, categoria: "Salgados" },
    { nome: "Kibe assado", descricao: "Bandeja assada, cortada na hora.", preco: 9, categoria: "Salgados" },
    { nome: "Charutinho de folha de uva", descricao: "Porção com 4 unidades.", preco: 16, categoria: "Salgados" },

    { nome: "Shawarma de frango", descricao: "Frango grelhado, salada e molho de alho.", preco: 28, categoria: "Pratos" },
    { nome: "Shawarma de carne", descricao: "Carne fatiada, salada e molho de tahine.", preco: 32, categoria: "Pratos" },
    { nome: "Prato misto árabe", descricao: "Kibe, esfiha, tabule e homus. Serve 2 pessoas.", preco: 48, categoria: "Pratos" },
    { nome: "Tabule", descricao: "Porção individual.", preco: 18, categoria: "Pratos" },
    { nome: "Homus", descricao: "Pasta de grão-de-bico com pão sírio.", preco: 20, categoria: "Pratos" },

    { nome: "Baklava", descricao: "3 unidades, com pistache.", preco: 18, categoria: "Doces" },
    { nome: "Kunafa individual", descricao: "Servida quente, com calda de laranja.", preco: 22, categoria: "Doces" },

    { nome: "Café árabe", descricao: "Com cardamomo.", preco: 7, categoria: "Bebidas" },
    { nome: "Chá de hortelã", descricao: "Quente, na jarra pequena.", preco: 8, categoria: "Bebidas" },
    { nome: "Suco de limão com hortelã", descricao: "Copo de 400 ml.", preco: 12, categoria: "Bebidas" },
    { nome: "Refrigerante lata", descricao: "350 ml.", preco: 6, categoria: "Bebidas" },
    { nome: "Água", descricao: "500 ml.", preco: 4, categoria: "Bebidas" }
  ];

  var pedido = [];                 // cada item do pedido: { nome, preco, qtd }
  var categoriaAtual = "Esfihas";

  var listaPedido = document.querySelector("#pedido-lista");
  var textoVazio = document.querySelector("#pedido-vazio");
  var textoTotal = document.querySelector("#pedido-total");
  var botaoEnviar = document.querySelector("#pedido-enviar");
  var botoesCategoria = document.querySelectorAll(".categoria");

  // Transforma 9.5 em "R$ 9,50"
  function formatarPreco(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
  }

  // Desenha os itens da categoria escolhida
  function mostrarItens() {
    var html = "";
    for (var i = 0; i < itens.length; i++) {
      var item = itens[i];
      if (item.categoria === categoriaAtual) {
        html += '<li class="item">';
        html += '  <div class="item-info"><h3>' + item.nome + '</h3><p>' + item.descricao + '</p></div>';
        html += '  <span class="item-preco">' + formatarPreco(item.preco) + '</span>';
        html += '  <button class="botao botao-contorno" type="button" data-adicionar="' + i + '">Adicionar</button>';
        html += '</li>';
      }
    }
    listaItens.innerHTML = html;
  }

  // Desenha o pedido, o total e o link do WhatsApp
  function mostrarPedido() {
    var html = "";
    var total = 0;
    var mensagem = "Olá! Quero fazer um pedido:\n";

    for (var i = 0; i < pedido.length; i++) {
      var p = pedido[i];
      total += p.preco * p.qtd;
      mensagem += "- " + p.qtd + "x " + p.nome + "\n";

      html += '<li>';
      html += '  <span class="pedido-nome">' + p.nome + '</span>';
      html += '  <span class="pedido-qtd">';
      html += '    <button class="qtd-botao" type="button" data-menos="' + i + '" aria-label="Tirar um ' + p.nome + '">−</button>';
      html += '    <span>' + p.qtd + '</span>';
      html += '    <button class="qtd-botao" type="button" data-mais="' + i + '" aria-label="Adicionar mais um ' + p.nome + '">+</button>';
      html += '  </span>';
      html += '</li>';
    }

    listaPedido.innerHTML = html;
    textoTotal.textContent = formatarPreco(total);
    textoVazio.hidden = pedido.length > 0;

    if (pedido.length === 0) {
      botaoEnviar.setAttribute("aria-disabled", "true");
      botaoEnviar.href = "#";
    } else {
      mensagem += "Total: " + formatarPreco(total);
      botaoEnviar.removeAttribute("aria-disabled");
      botaoEnviar.href = "https://wa.me/5511900000000?text=" + encodeURIComponent(mensagem);
    }
  }

  // Adiciona um item ao pedido (se já existe, aumenta a quantidade)
  function adicionar(indice) {
    var item = itens[indice];
    for (var i = 0; i < pedido.length; i++) {
      if (pedido[i].nome === item.nome) {
        pedido[i].qtd += 1;
        return;
      }
    }
    pedido.push({ nome: item.nome, preco: item.preco, qtd: 1 });
  }

  // Clicou em "Adicionar"
  listaItens.addEventListener("click", function (evento) {
    var indice = evento.target.dataset.adicionar;
    if (indice !== undefined) {
      adicionar(Number(indice));
      mostrarPedido();
    }
  });

  // Clicou em + ou − no pedido
  listaPedido.addEventListener("click", function (evento) {
    var mais = evento.target.dataset.mais;
    var menos = evento.target.dataset.menos;

    if (mais !== undefined) {
      pedido[Number(mais)].qtd += 1;
    }
    if (menos !== undefined) {
      var posicao = Number(menos);
      pedido[posicao].qtd -= 1;
      if (pedido[posicao].qtd === 0) {
        pedido.splice(posicao, 1); // tira o item do pedido
      }
    }
    mostrarPedido();
  });

  // Trocou de categoria
  botoesCategoria.forEach(function (botao) {
    botao.addEventListener("click", function () {
      categoriaAtual = botao.dataset.categoria;
      botoesCategoria.forEach(function (b) {
        b.setAttribute("aria-pressed", "false");
      });
      botao.setAttribute("aria-pressed", "true");
      mostrarItens();
    });
  });

  // Se o pedido está vazio, o botão do WhatsApp não faz nada
  botaoEnviar.addEventListener("click", function (evento) {
    if (botaoEnviar.getAttribute("aria-disabled") === "true") {
      evento.preventDefault();
    }
  });

  mostrarItens();
  mostrarPedido();
}


// ===== Filtro das avaliações (só na página de avaliações) =====
var botoesFiltro = document.querySelectorAll(".filtro");
var avaliacoes = document.querySelectorAll(".avaliacao");

botoesFiltro.forEach(function (botao) {
  botao.addEventListener("click", function () {
    var filtro = botao.dataset.filtro; // "todas", "5" ou "menos"

    botoesFiltro.forEach(function (b) {
      b.setAttribute("aria-pressed", "false");
    });
    botao.setAttribute("aria-pressed", "true");

    avaliacoes.forEach(function (aval) {
      var nota = Number(aval.dataset.nota);
      var mostrar = true;

      if (filtro === "5") {
        mostrar = nota === 5;
      } else if (filtro === "menos") {
        mostrar = nota <= 4;
      }

      aval.hidden = !mostrar;
    });
  });
});
