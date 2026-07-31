/**
 * ==========================================================
 * Sistema de Escalas v2.0
 * Arquivo: Mensagens.gs
 * ==========================================================
 * Responsável exclusivamente pela geração das mensagens.
 */


/**
 * Gera a mensagem individual de um voluntário.
 * @param {Object} pessoa
 * @returns {string}
 */
function gerarMensagemIndividual(pessoa) {

  if (!pessoa) {
    throw new Error("Voluntário não informado.");
  }

  const data = formatarData(obterProximoDomingo());

  return `Olá ${pessoa.nome}! 😊

Você está escalado para servir no culto deste domingo.

📅 Data: ${data}
🕡 Horário: ${CONFIG.HORARIO_CULTO}

${emojiFuncao(pessoa.funcao)} Função:
${pessoa.funcao}

Pedimos que chegue com pelo menos 30 minutos de antecedência.

Muito obrigado por servir ao Reino de Deus!

${CONFIG.WHATSAPP.DESPEDIDA}`;

}


/**
 * Gera a mensagem destinada ao grupo.
 * @returns {string}
 */
function gerarMensagemGrupo() {

  const equipe = obterEquipeDaSemana();

  if (!Array.isArray(equipe) || equipe.length === 0) {
    return "Nenhuma equipe foi encontrada para a próxima escala.";
  }

  const data = formatarData(
    obterProximoDomingo()
  );

  const linhas = [];

  linhas.push(`🎥 *${CONFIG.TITULOS.ESCALA}*`);
  linhas.push("");
  linhas.push(`📅 Data: ${data}`);
  linhas.push(`🕡 Horário: ${CONFIG.HORARIO_CULTO}`);
  linhas.push("");
  linhas.push("Equipe escalada:");
  linhas.push("");

  equipe.forEach(function (pessoa) {

    linhas.push(
      `${emojiFuncao(pessoa.funcao)} *${pessoa.funcao}*`
    );

    linhas.push(`👤 ${pessoa.nome}`);
    linhas.push("");

  });

  linhas.push("Pedimos que todos cheguem com antecedência.");
  linhas.push("");
  linhas.push(CONFIG.WHATSAPP.DESPEDIDA);

  return linhas.join("\n");

}


/**
 * Retorna todas as mensagens individuais.
 * Útil para futuras integrações.
 *
 * @returns {Array<Object>}
 */
function gerarMensagensIndividuais() {

  const equipe = obterEquipeDaSemana();

  if (!Array.isArray(equipe) || equipe.length === 0) {
    return [];
  }

  return equipe.map(function (pessoa) {

    const mensagem = gerarMensagemIndividual(pessoa);

    return {

      nome: pessoa.nome,

      telefone: pessoa.telefone,

      funcao: pessoa.funcao,

      mensagem,

      link: criarLinkWhatsApp(
        pessoa.telefone,
        mensagem
      )

    };

  });

}


/**
 * Exibe a mensagem do grupo nos logs.
 */
function testarMensagemGrupo() {

  Logger.log(
    gerarMensagemGrupo()
  );

}


/**
 * Exibe a primeira mensagem individual nos logs.
 */
function testarMensagemIndividual() {

  const mensagens = gerarMensagensIndividuais();

  if (mensagens.length === 0) {
    Logger.log("Nenhum voluntário encontrado.");
    return;
  }

  Logger.log(
    mensagens[0].mensagem
  );

}