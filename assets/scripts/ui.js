//==============================CANDIDATO-FORMULÁRIO=========================================

// - Exportações

export const formulario = document.getElementById("formCandidato");

export const mensagem = document.getElementById("mensagemUsuario");

export const mensagemJson = document.getElementById("mensagemJson");

export const sessaoCards = document.getElementById("sessaoVagas");

export const footer = document.getElementById("rodape");

export const botaoRemover = document.getElementById("btnRemover")

// - Função CandidatoFormulario

export function CandidatoFormulario(callback, classeSelecionada) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    console.log("Formulário enviado!");

    const habilidadesMarcadas = document.querySelectorAll(
      'input[name="habilidade"]:checked',
    );

    const candidato = {
      nome: document.getElementById("campoNome").value,
      area: document.getElementById("campoArea").value,
      habilidades: Array.from(habilidadesMarcadas).map(
        (checkbox) => checkbox.value,
      ),
      modeloTrabalho: document.getElementById("campoModelo").value,
      anosExperiencia: document.getElementById("campoAnos").value,
    };

    console.log("Validando formulário...");

    function Validacao() {
      if (candidato.nome.length <= 2) {
        mensagem.textContent = `Nome: "${candidato.nome}" é muito pequeno(a), insira um nome maior.`;
        mensagem.classList.add("texto-vermelho");
        mensagem.classList.remove("texto-verde");
        return false;
      } else if (candidato.nome.length >= 31) {
        mensagem.textContent = `Nome: "${candidato.nome}" é muito grande, insira um nome menor.`;
        mensagem.classList.add("texto-vermelho");
        mensagem.classList.remove("texto-verde");
        return false;
      }

      if (candidato.area.length <= 3) {
        mensagem.textContent = `Área: "${candidato.area}" é muito pequeno(a), insira uma nome de área maior.`;
        mensagem.classList.add("texto-vermelho");
        mensagem.classList.remove("texto-verde");
        return false;
      } else if (candidato.area.length >= 31) {
        mensagem.textContent = `Área: "${candidato.area}" é muito grande, insira um nome de área menor.`;
        mensagem.classList.add("texto-vermelho");
        mensagem.classList.remove("texto-verde");
        return false;
      }

      if (habilidadesMarcadas.length == 0) {
        mensagem.textContent = `Escolha ao menos uma habilidade.`;
        mensagem.classList.add("texto-vermelho");
        mensagem.classList.remove("texto-verde");
        return false;
      }

      console.log("Formulário validado com sucesso!");

      mensagem.textContent = "Cadastro realizado com sucesso!";
      mensagem.classList.add("texto-verde");
      mensagem.classList.remove("texto-vermelho");

      return true;
    }

    if (!Validacao()) {
      return;
    }

    const objetoCandidato = (perfilCandidato) => {
      return new classeSelecionada(
        perfilCandidato.nome,
        perfilCandidato.area,
        perfilCandidato.habilidades,
        perfilCandidato.modeloTrabalho,
        perfilCandidato.anosExperiencia,
      );
    };

    callback(objetoCandidato(candidato));
  });
}

export function ExibirMensagemErro(mensagem, tema) {
  mensagemJson.textContent = mensagem;
  mensagemJson.classList.remove("texto-verde", "texto-vermelho");
  mensagemJson.classList.add(tema);
}


export async function CriarCardsVaga(vagas) {
  let i = 0;

  vagas.forEach((vaga) => {
    let card = document.createElement("div");

    card.classList.add("card");

    let id = document.createElement("p");
    id.textContent = `Id: ${vaga.getId()}`;

    let empresa = document.createElement("p");
    empresa.textContent = `Empresa: ${vaga.getEmpresa()}`;

    let cargo = document.createElement("p");
    cargo.textContent = `Cargo: ${vaga.getCargo()}`;

    let requisitos = document.createElement("p");
    requisitos.textContent = `Requisitos: ${vaga.getRequisitos()}`;

    let salario = document.createElement("p");
    salario.textContent = `Salário: ${vaga.getSalario()}`;

    let modeloTrabalho = document.createElement("p");
    modeloTrabalho.textContent = `Modelo de trabalho: ${vaga.getModeloTrabalho()}`;

    let anosExperiencia = document.createElement("p");
    anosExperiencia.textContent = `Anos de experiência: ${vaga.getAnosExperiencia()}`;

    let paragrafos = [
      id,
      empresa,
      cargo,
      requisitos,
      salario,
      modeloTrabalho,
      anosExperiencia
    ];

    paragrafos.forEach((p) => {
      p.classList.add("texto");
      p.id = `${i}`;
      card.appendChild(p);
    });

    i++;

    sessaoCards.appendChild(card);
  });
}


export function ExibeCalculoComparacao(arrayResposta) {
  arrayResposta.forEach((resposta) => {
    let CardAtual = document.getElementById(resposta.id);

    let texto = document.createElement("p");

    texto.textContent = `
  Esta é a sua porcentagem de compatibilidade com a vaga atual: ${resposta.resultado}%
  `;

    CardAtual.replaceChildren(texto);
  });
}

export function ExibeCalculoCompatibilidade(arrayResposta) {
  arrayResposta.forEach((resposta) => {
    let CardAtual = document.getElementById(resposta.id);

    let texto = document.createElement("span");

    texto.textContent = `
  Nível de compatibilidade: ${resposta.classificacao}
  `;

    CardAtual.appendChild(texto);
  });
}

// export function MudaCorVaga(arrayResposta) {
//   arrayResposta.forEach((resposta) => {
//     let CardTexto = document.getElementById(resposta.id);
//     let CardAtual = CardTexto.parentElement;

//     if (resposta.classificacao === "Total") {
//       CardAtual.className = '';
//       CardAtual.classList.add("vagaCompTotal");
//       CardTexto.classList.add("textoPreto");
//     } else if (resposta.classificacao === "Alto") {
//       CardAtual.className = '';
//       CardAtual.classList.add("vagaCompAlta");
//     } else if (resposta.classificacao === "Moderado") {
//       CardAtual.className = '';
//       CardAtual.classList.add("vagaCompMedia");
//     } else if (resposta.classificacao === "Baixo") {
//       CardAtual.className = '';
//       CardAtual.classList.add("vagaCompBaixa");
//     } else if (resposta.classificacao === "Nenhum") {
//       CardAtual.className = '';
//       CardAtual.classList.add("vagaCompNula");
//     }
//   })
// }

export function ExibeRecomendacaoEstudos(arrayResposta) {
  arrayResposta.forEach((resposta) => {

    let CardAtual = document.getElementById(resposta.id);

    let texto = document.createElement("p");

    texto.classList.add("texto-vermelho");

    texto.innerHTML = `
  ${resposta.recomendacaoEstudos == "" ? "" : `Recomendação de estudos, para a vaga com o index ${resposta.id} opte por estudar as seguintes tecnologias:
  ${resposta.recomendacaoEstudos}
  `}`;

    CardAtual.appendChild(texto);
  });
}
