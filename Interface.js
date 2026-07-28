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

  const html = HtmlService
    .createHtmlOutputFromFile("Sidebar")
    .setTitle("🎥 Sistema de Escalas");

  SpreadsheetApp
    .getUi()
    .showSidebar(html);

}