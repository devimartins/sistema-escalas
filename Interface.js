/**
 * ==========================================================
 * Sistema de Escalas v4.0
 * Arquivo: Sidebar.gs
 * ==========================================================
 */

/**
 * Abre o painel lateral.
 */
function abrirSidebar() {

  try {

    const html = HtmlService
      .createHtmlOutputFromFile("Sidebar")
      .setTitle("🎥 Sistema de Escalas");

    SpreadsheetApp
      .getUi()
      .showSidebar(html);

  } catch (erro) {

    Logger.log(erro);

    SpreadsheetApp
      .getUi()
      .alert(
        "Não foi possível abrir o painel lateral.\n\nVerifique se o arquivo 'Sidebar.html' existe no projeto."
      );

  }

}