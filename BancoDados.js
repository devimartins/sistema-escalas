/**
 * ==========================================================
 * Sistema de Escalas v3.1
 * Arquivo: BancoDados.gs
 * ==========================================================
 * Camada de acesso aos dados da planilha.
 */


/**
 * Lê todos os registros de uma aba.
 */
function lerRegistros(nomeAba) {

  const aba = getAba(nomeAba);

  const dados = aba.getDataRange().getValues();

  if (dados.length <= 1) {
    return [];
  }

  const cabecalho = dados[0];

  const registros = [];

  for (let i = 1; i < dados.length; i++) {

    if (dados[i].join("") === "") {
      continue;
    }

    const registro = {};

    cabecalho.forEach(function(coluna, indice) {

      registro[coluna] = dados[i][indice];

    });

    registros.push(registro);

  }

  return registros;

}


/**
 * Sobrescreve todos os registros de uma aba.
 */
function salvarRegistros(nomeAba, cabecalho, registros) {

  const aba = obterOuCriarAba(nomeAba);

  limparAba(aba);

  aba.getRange(
    1,
    1,
    1,
    cabecalho.length
  ).setValues([cabecalho]);

  estilizarCabecalho(
    aba.getRange(
      1,
      1,
      1,
      cabecalho.length
    )
  );

  if (registros.length > 0) {

    aba.getRange(
      2,
      1,
      registros.length,
      cabecalho.length
    ).setValues(registros);

  }

  ajustarColunas(aba);

}


/**
 * Acrescenta um registro ao final.
 */
function adicionarRegistro(nomeAba, registro) {

  const aba = obterOuCriarAba(nomeAba);

  aba.appendRow(registro);

}


/**
 * Limpa apenas os dados,
 * preservando o cabeçalho.
 */
function limparRegistros(nomeAba) {

  const aba = getAba(nomeAba);

  if (aba.getLastRow() > 1) {

    aba.getRange(
      2,
      1,
      aba.getLastRow() - 1,
      aba.getLastColumn()
    ).clearContent();

  }

}


/**
 * Teste.
 */
function testarBancoDados() {

  Logger.log(

    JSON.stringify(

      lerRegistros(
        CONFIG.ABAS.EQUIPE
      ),

      null,

      2

    )

  );

}