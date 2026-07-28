/**
 * ==========================================================
 * Sistema de Escalas v3.1
 * Arquivo: Escala.gs
 * ==========================================================
 * Responsável exclusivamente pelo cálculo da escala.
 */


/**
 * Retorna o primeiro domingo configurado.
 */
function obterPrimeiroDomingo() {

  const data = obterValorConfig(
    CONFIG.CAMPOS.PRIMEIRO_DOMINGO
  );

  if (!(data instanceof Date)) {

    throw new Error(
      'A data "Primeiro Domingo" é inválida.'
    );

  }

  data.setHours(0, 0, 0, 0);

  return data;

}


/**
 * Retorna o próximo domingo.
 */
function obterProximoDomingo() {

  const hoje = new Date();

  hoje.setHours(0, 0, 0, 0);

  const domingo = new Date(hoje);

  const dias = (7 - hoje.getDay()) % 7;

  domingo.setDate(
    hoje.getDate() + dias
  );

  return domingo;

}


/**
 * Calcula a semana do rodízio.
 */
function obterSemanaRodizio() {

  const primeiro = obterPrimeiroDomingo();

  const proximo = obterProximoDomingo();

  const diferenca =
    proximo.getTime() - primeiro.getTime();

  return Math.floor(
    diferenca / (1000 * 60 * 60 * 24 * 7)
  );

}


/**
 * Retorna a equipe escalada da semana.
 */
function obterEquipeDaSemana(
  ministerio = CONFIG.MINISTERIO_PADRAO
) {

  validarEquipe();

  const equipe =
    obterEquipeAtiva(ministerio);

  const grupos =
    agruparEquipePorFuncao(equipe);

  const semana =
    obterSemanaRodizio();

  const escala = [];

  Object.keys(grupos)
    .sort()
    .forEach(funcao => {

      const pessoas = grupos[funcao];

      if (pessoas.length === 0)
        return;

      const indice =
        semana % pessoas.length;

      escala.push(
        pessoas[indice]
      );

    });

  return escala;

}


/**
 * Retorna a escala de uma data específica.
 */
function obterEquipePorData(
  data,
  ministerio = CONFIG.MINISTERIO_PADRAO
) {

  const primeiro =
    obterPrimeiroDomingo();

  primeiro.setHours(0, 0, 0, 0);

  const alvo = new Date(data);

  alvo.setHours(0, 0, 0, 0);

  const semanas = Math.floor(

    (alvo.getTime() - primeiro.getTime()) /
    (1000 * 60 * 60 * 24 * 7)

  );

  const equipe =
    obterEquipeAtiva(ministerio);

  const grupos =
    agruparEquipePorFuncao(equipe);

  const resultado = [];

  Object.keys(grupos)
    .sort()
    .forEach(funcao => {

      const pessoas = grupos[funcao];

      const indice =
        semanas % pessoas.length;

      resultado.push(
        pessoas[indice]
      );

    });

  return resultado;

}


/**
 * Gera as próximas semanas.
 */
function gerarEscalasFuturas(
  quantidade = 8,
  ministerio = CONFIG.MINISTERIO_PADRAO
) {

  const primeiro =
    obterProximoDomingo();

  const escalas = [];

  for (let i = 0; i < quantidade; i++) {

    const data = new Date(primeiro);

    data.setDate(
      primeiro.getDate() + (i * 7)
    );

    escalas.push({

      data: new Date(data),

      equipe: obterEquipePorData(
        data,
        ministerio
      )

    });

  }

  return escalas;

}


/**
 * Teste da escala.
 */
function testarEscala() {

  const equipe =
    obterEquipeDaSemana();

  const aba =
    obterOuCriarAba("Teste");

  limparAba(aba);

  escreverTabela(

    aba,

    1,

    [

      "Função",

      "Escalado",

      "Telefone"

    ],

    equipe.map(item => [

      item.funcao,

      item.nome,

      item.telefone

    ])

  );

  ajustarColunas(aba);

}


/**
 * Teste das próximas semanas.
 */
function testarEscalasFuturas() {

  Logger.log(

    JSON.stringify(

      gerarEscalasFuturas(4),

      null,

      2

    )

  );

}