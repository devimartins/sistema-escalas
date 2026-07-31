/**
 * ==========================================================
 * Sistema de Escalas v2.0
 * Arquivo: WhatsApp.gs
 * ==========================================================
 * Responsável por gerar o Painel da escala.
 */

/**
 * Gera todo o painel.
 */
function gerarPainel() {

  const aba = obterOuCriarAba(CONFIG.ABAS.PAINEL);

  limparAba(aba);

  const equipe = obterEquipeDaSemana();

  // Validação da equipe
  if (!Array.isArray(equipe) || equipe.length === 0) {

    SpreadsheetApp.getUi().alert(
      "Nenhuma equipe foi encontrada para a próxima escala."
    );

    return;

  }

  const data = formatarData(obterProximoDomingo());

  //----------------------------------------------------------
  // TÍTULO
  //----------------------------------------------------------

  aba.getRange("A1:C1")
    .merge()
    .setValue(CONFIG.TITULOS.DASHBOARD);

  estilizarTitulo(
    aba.getRange("A1:C1")
  );

  //----------------------------------------------------------
  // INFORMAÇÕES
  //----------------------------------------------------------

  aba.getRange("A3").setValue("📅 Próximo culto:");
  aba.getRange("B3").setValue(data);

  aba.getRange("A4").setValue("🕡 Horário:");
  aba.getRange("B4").setValue(CONFIG.HORARIO_CULTO);

  //----------------------------------------------------------
  // TABELA
  //----------------------------------------------------------

  const tabela = equipe.map(function (pessoa) {

    const mensagem = gerarMensagemIndividual(pessoa);

    return [

      `${emojiFuncao(pessoa.funcao)} ${pessoa.funcao}`,

      pessoa.nome,

      criarLinkWhatsApp(
        pessoa.telefone,
        mensagem
      )

    ];

  });

  escreverTabela(

    aba,

    6,

    CONFIG.TABELA.CABECALHO,

    tabela

  );

  //----------------------------------------------------------
  // MENSAGEM DO GRUPO
  //----------------------------------------------------------

  const linhaMensagem = 8 + tabela.length;

  aba.getRange(
    linhaMensagem,
    1,
    1,
    3
  )
  .merge()
  .setValue(CONFIG.TITULOS.MENSAGEM);

  estilizarTitulo(
    aba.getRange(
      linhaMensagem,
      1,
      1,
      3
    )
  );

  aba.getRange(
    linhaMensagem + 1,
    1,
    10,
    3
  )
  .merge()
  .setValue(
    gerarMensagemGrupo()
  );

  quebrarTexto(

    aba.getRange(
      linhaMensagem + 1,
      1,
      10,
      3
    )

  );

  //----------------------------------------------------------
  // RODAPÉ
  //----------------------------------------------------------

  const linhaRodape = linhaMensagem + 12;

  aba.getRange(
    linhaRodape,
    1
  )
  .setValue(
    "Última atualização:"
  );

  aba.getRange(
    linhaRodape,
    2
  )
  .setValue(
    formatarDataHora(
      new Date()
    )
  );

  //----------------------------------------------------------
  // FORMATAÇÃO
  //----------------------------------------------------------

  ajustarColunas(aba);

}

/**
 * Atualiza o painel.
 */
function atualizarPainel() {

  gerarPainel();

}

/**
 * Teste.
 */
function testarPainel() {

  gerarPainel();

}