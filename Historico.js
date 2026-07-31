/**
 * ==========================================================
 * Sistema de Escalas v3.1
 * Arquivo: Historico.gs
 * ==========================================================
 * Geração do histórico e planejamento de escalas.
 */


/**
 * Gera o histórico das próximas semanas.
 *
 * @param {number} quantidade Número de semanas.
 */
function gerarHistorico(quantidade = 8) {

  const NOME_ABA = "Histórico";

  const aba = obterOuCriarAba(NOME_ABA);

  limparAba(aba);

  const cabecalho = [[
    "Data",
    "Função",
    "Escalado",
    "Telefone"
  ]];

  aba.getRange(1, 1, 1, cabecalho[0].length)
    .setValues(cabecalho);

  estilizarCabecalho(
    aba.getRange(1, 1, 1, cabecalho[0].length)
  );

  const escalas = gerarEscalasFuturas(quantidade);

  // Validação das escalas
  if (!Array.isArray(escalas) || escalas.length === 0) {

    SpreadsheetApp.getUi().alert(
      "Nenhuma escala futura pôde ser gerada."
    );

    aba.autoResizeColumns(1, 4);

    return;

  }

  const linhas = [];

  escalas.forEach(function (escala) {

    escala.equipe.forEach(function (pessoa) {

      linhas.push([

        formatarData(escala.data),

        pessoa.funcao,

        pessoa.nome,

        pessoa.telefone

      ]);

    });

  });

  if (linhas.length > 0) {

    aba.getRange(
      2,
      1,
      linhas.length,
      4
    ).setValues(linhas);

  }

  aba.autoResizeColumns(1, 4);

}


/**
 * Gera 4 semanas.
 */
function gerarHistorico4() {

  gerarHistorico(4);

}


/**
 * Gera 8 semanas.
 */
function gerarHistorico8() {

  gerarHistorico(8);

}


/**
 * Gera 12 semanas.
 */
function gerarHistorico12() {

  gerarHistorico(12);

}


/**
 * Teste.
 */
function testarHistorico() {

  gerarHistorico();

}