/**
 * ==========================================================
 * Sistema de Escalas v4.0
 * Arquivo: Menu.gs
 * ==========================================================
 */

function onOpen() {

  SpreadsheetApp.getUi()
    .createMenu("🎥 Sistema de Escalas")

    .addItem(
      "🖥 Abrir Painel",
      "abrirSidebar"
    )

    .addSeparator()

    .addItem(
      "📋 Gerar Painel",
      "gerarPainel"
    )

    .addItem(
      "📅 Gerar Histórico (4 semanas)",
      "gerarHistorico4"
    )

    .addItem(
      "📅 Gerar Histórico (8 semanas)",
      "gerarHistorico8"
    )

    .addItem(
      "📅 Gerar Histórico (12 semanas)",
      "gerarHistorico12"
    )

    .addSeparator()

    .addItem(
      "👥 Testar Escala",
      "testarEscala"
    )

    .addItem(
      "💬 Testar Mensagem do Grupo",
      "testarMensagemGrupo"
    )

    .addItem(
      "📱 Testar Mensagem Individual",
      "testarMensagemIndividual"
    )

    .addSeparator()

    .addItem(
      "🔄 Atualizar Painel",
      "atualizarPainel"
    )

    .addToUi();

}