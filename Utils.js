/**
 * ==========================================================
 * Sistema de Escalas v2.0
 * Arquivo: Utils.gs
 * ==========================================================
 * Funções utilitárias reutilizadas por todo o sistema.
 */

/**
 * Retorna a planilha ativa.
 */
function getPlanilha() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * Retorna uma aba pelo nome.
 */
function getAba(nome) {

  const aba = getPlanilha().getSheetByName(nome);

  if (!aba) {
    throw new Error(`A aba "${nome}" não foi encontrada.`);
  }

  return aba;

}

/**
 * Obtém uma aba ou cria caso não exista.
 */
function obterOuCriarAba(nome) {

  let aba = getPlanilha().getSheetByName(nome);

  if (!aba) {
    aba = getPlanilha().insertSheet(nome);
  }

  return aba;

}

/**
 * Limpa uma aba.
 */
function limparAba(aba) {

  aba.clear();
  aba.clearFormats();

}

/**
 * Formata uma data.
 */
function formatarData(data) {

  return Utilities.formatDate(
    data,
    Session.getScriptTimeZone(),
    "dd/MM/yyyy"
  );

}

/**
 * Formata data e hora.
 */
function formatarDataHora(data) {

  return Utilities.formatDate(
    data,
    Session.getScriptTimeZone(),
    "dd/MM/yyyy HH:mm"
  );

}

/**
 * Remove tudo que não for número.
 */
function limparTelefone(telefone) {

  return String(telefone).replace(/\D/g, "");

}

/**
 * Cria um link do WhatsApp.
 */
function criarLinkWhatsApp(telefone, mensagem) {

  telefone = limparTelefone(telefone);

  return "https://wa.me/" +
    telefone +
    "?text=" +
    encodeURIComponent(mensagem);

}

/**
 * Retorna o emoji da função.
 */
function emojiFuncao(funcao) {

  return CONFIG.EMOJIS[funcao] || "📌";

}

/**
 * Lê um campo da aba Config.
 */
function obterValorConfig(campo) {

  const aba = getAba(CONFIG.ABAS.CONFIG);

  const dados = aba.getDataRange().getValues();

  for (let i = 1; i < dados.length; i++) {

    if (dados[i][0] === campo) {
      return dados[i][1];
    }

  }

  throw new Error(`Campo "${campo}" não encontrado na aba Config.`);

}

/**
 * Centraliza um intervalo.
 */
function centralizar(range) {

  range
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");

}

/**
 * Aplica estilo ao título principal.
 */
function estilizarTitulo(range) {

  range
    .setBackground(CONFIG.CORES.AZUL)
    .setFontColor(CONFIG.CORES.BRANCO)
    .setFontWeight("bold")
    .setFontSize(16);

  centralizar(range);

}

/**
 * Aplica estilo ao cabeçalho de uma tabela.
 */
function estilizarCabecalho(range) {

  range
    .setBackground(CONFIG.CORES.AZUL)
    .setFontColor(CONFIG.CORES.BRANCO)
    .setFontWeight("bold");

  centralizar(range);

}

/**
 * Ajusta automaticamente todas as colunas utilizadas.
 */
function ajustarColunas(aba) {

  const ultimaColuna = aba.getLastColumn();

  if (ultimaColuna > 0) {
    aba.autoResizeColumns(1, ultimaColuna);
  }

}

/**
 * Aplica quebra de linha.
 */
function quebrarTexto(range) {

  range.setWrap(true);

}

/**
 * Escreve uma tabela.
 */
function escreverTabela(aba, linha, cabecalho, dados) {

  aba.getRange(
    linha,
    1,
    1,
    cabecalho.length
  ).setValues([cabecalho]);

  estilizarCabecalho(
    aba.getRange(
      linha,
      1,
      1,
      cabecalho.length
    )
  );

  if (dados.length === 0) {
    return;
  }

  aba.getRange(
    linha + 1,
    1,
    dados.length,
    cabecalho.length
  ).setValues(dados);

}