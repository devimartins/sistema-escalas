/**
 * ==========================================================
 * Sistema de Escalas v3.1
 * Arquivo: Equipe.gs
 * ==========================================================
 * Responsável pelo gerenciamento da equipe.
 */


/**
 * Retorna todos os voluntários.
 */
function obterEquipe(ministerio = CONFIG.MINISTERIO_PADRAO) {

  const aba = getAba(CONFIG.ABAS.EQUIPE);

  const dados = aba.getDataRange().getValues();

  const equipe = [];

  for (let i = 1; i < dados.length; i++) {

    if (dados[i].join("") === "") continue;

    const registro = {

      ministerio: String(dados[i][0]).trim(),

      funcao: String(dados[i][1]).trim(),

      ordem: Number(dados[i][2]),

      nome: String(dados[i][3]).trim(),

      telefone: limparTelefone(dados[i][4]),

      ativo: dados.length >= 6
        ? String(dados[i][5]).trim().toUpperCase() !== "NÃO"
        : true

    };

    if (registro.ministerio !== ministerio)
      continue;

    if (!registro.nome)
      continue;

    if (!registro.funcao)
      continue;

    equipe.push(registro);

  }

  return equipe;

}


/**
 * Retorna apenas voluntários ativos.
 */
function obterEquipeAtiva(ministerio = CONFIG.MINISTERIO_PADRAO) {

  return obterEquipe(ministerio)
    .filter(pessoa => pessoa.ativo);

}


/**
 * Agrupa voluntários por função.
 */
function agruparEquipePorFuncao(equipe) {

  const grupos = {};

  equipe.forEach(pessoa => {

    if (!grupos[pessoa.funcao]) {

      grupos[pessoa.funcao] = [];

    }

    grupos[pessoa.funcao].push(pessoa);

  });

  Object.keys(grupos).forEach(funcao => {

    grupos[funcao].sort(
      (a, b) => a.ordem - b.ordem
    );

  });

  return grupos;

}


/**
 * Lista todas as funções cadastradas.
 */
function listarFuncoes(ministerio = CONFIG.MINISTERIO_PADRAO) {

  return [...new Set(

    obterEquipeAtiva(ministerio)
      .map(item => item.funcao)

  )].sort();

}


/**
 * Valida a equipe.
 */
function validarEquipe() {

  const equipe = obterEquipe();

  if (equipe.length === 0) {

    throw new Error(
      "Nenhum voluntário encontrado."
    );

  }

  equipe.forEach(pessoa => {

    if (!pessoa.nome) {

      throw new Error(
        "Existe um voluntário sem nome."
      );

    }

    if (!pessoa.funcao) {

      throw new Error(
        `A pessoa "${pessoa.nome}" está sem função.`
      );

    }

    if (!pessoa.ordem) {

      throw new Error(
        `A pessoa "${pessoa.nome}" está sem ordem.`
      );

    }

  });

}


/**
 * Teste.
 */
function testarEquipe() {

  Logger.log(

    JSON.stringify(
      obterEquipeAtiva(),
      null,
      2
    )

  );

}