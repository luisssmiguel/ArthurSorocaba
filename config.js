/**
 * Configuração Central — Associação Beneficente Casa Arthur Sorocaba
 * ------------------------------------------------------------------
 * Edite apenas este arquivo para atualizar chave PIX, dados bancários,
 * links de documentos de transparência, telefone ou redes sociais.
 * Todo o site funciona 100% de forma gratuita (sem servidor ou mensalidade).
 */
window.CASA_ARTHUR_CONFIG = {
  instituicao: {
    nomeCurto: "Casa Arthur Sorocaba",
    razaoSocial: "Associação Beneficente Casa Arthur Sorocaba",
    cnpj: "62.630.051/0001-54",
    fundacao: "5 de novembro de 2026",
    endereco: "Rua Lima, 88 — Jardim América, Sorocaba - SP",
    cep: "18046-700",
    horario: "Segunda a sexta-feira, das 8h às 16h",
    whatsappNumero: "5515991000270",
    whatsappFormatado: "(15) 99100-0270",
    email: "", // Opcional: preencha quando houver e-mail institucional oficial (ex: "contato@casaarthursorocaba.org.br")
    instagramCasa: "https://www.instagram.com/casaarthursorocaba/",
    instagramCasaHandle: "@casaarthursorocaba",
    instagramCampanha: "https://www.instagram.com/arthursorocaba/",
    instagramCampanhaHandle: "@arthursorocaba",
    siteCampanhaArthur: "https://arthursorocaba.com.br/",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Lima,+88,+Jardim+America,+Sorocaba,+SP"
  },

  /**
   * DADOS DE DOAÇÃO OFICIAL DA ASSOCIAÇÃO (SEPARADOS DA CAMPANHA INDIVIDUAL DO ARTHUR)
   * ----------------------------------------------------------------------------------
   * IMPORTANTE: Deixe `chavePix` vazia ("") enquanto a chave oficial da Associação
   * não for inserida pela diretoria. Enquanto estiver vazia, o botão de doação
   * orientará o doador com segurança para confirmar a chave oficial no WhatsApp
   * (15) 99100-0270, evitando qualquer risco de erro ou golpe.
   */
  doacao: {
    chavePix: "", // Exemplo: "62.630.051/0001-54" (preencher somente após confirmação oficial da diretoria)
    tipoChavePix: "CNPJ",
    titularConta: "Associação Beneficente Casa Arthur Sorocaba",
    banco: "", // Exemplo: "Banco do Brasil / Sicredi / Itaú"
    agencia: "",
    conta: "",
    opcoesValores: [
      {
        valor: 30,
        descricaoUnica: "Contribui para o café de acolhimento e materiais de triagem das famílias",
        descricaoMensal: "Mantém materiais mensais de acolhimento e escuta social na sede"
      },
      {
        valor: 50,
        descricaoUnica: "Ajuda a viabilizar impressões de laudos, documentos e orientações de direitos",
        descricaoMensal: "Apoia o acompanhamento contínuo de famílias na garantia de direitos"
      },
      {
        valor: 100,
        descricaoUnica: "Apoia cestas e itens essenciais para famílias em vulnerabilidade",
        descricaoMensal: "Fortalece mensalmente o apoio social e encaminhamentos da Casa"
      },
      {
        valor: 200,
        descricaoUnica: "Contribui para a estrutura da sede e articulação da rede voluntária",
        descricaoMensal: "Apadrinha os custos mensais de manutenção do espaço de acolhimento"
      }
    ]
  },

  /**
   * DOCUMENTOS DE TRANSPARÊNCIA
   * Substitua `url` por links públicos gratuitos (ex: Google Drive em modo visualização
   * ou arquivos PDF colocados na pasta /documentos do próprio site).
   */
  transparencia: [
    {
      id: "cnpj",
      titulo: "Cadastro Nacional (CNPJ) & Dados Institucionais",
      meta: "Associação Beneficente · CNPJ 62.630.051/0001-54",
      badge: "VERIFICADO",
      url: "",
      resumo:
        "A Associação Beneficente Casa Arthur Sorocaba está regularmente constituída sob o CNPJ 62.630.051/0001-54, com sede física na Rua Lima, 88 — Jardim América, Sorocaba/SP, dedicada exclusivamente ao acolhimento e orientação gratuita de famílias de crianças e adolescentes com doenças raras."
    },
    {
      id: "separacao",
      titulo: "Política de Separação de Contas — Casa vs. Campanha do Arthur",
      meta: "Compromisso público · Atualizado em 2026",
      badge: "IMPORTANTE",
      url: "",
      resumo:
        "Conforme comunicado oficial da diretoria, todas as atividades, doações e recursos destinados à manutenção da Associação Beneficente Casa Arthur Sorocaba são 100% independentes e mantidos em contas separadas da campanha de arrecadação para o tratamento individual do pequeno Arthur (arthursorocaba.com.br)."
    },
    {
      id: "antigolpe",
      titulo: "Cartilha de Segurança contra Golpes de PIX",
      meta: "Orientação aos doadores · 2026",
      badge: "SEGURANÇA",
      url: "",
      resumo:
        "Nunca realize transferências para chaves PIX enviadas por perfis desconhecidos ou mensagens privadas não verificadas. Sempre confira se a titularidade corresponde à Associação Beneficente Casa Arthur Sorocaba (CNPJ 62.630.051/0001-54) e confirme dúvidas exclusivamente pelo WhatsApp oficial (15) 99100-0270 ou Instagram @casaarthursorocaba."
    },
    {
      id: "relatorios",
      titulo: "Relatórios de Atividades & Prestação de Contas",
      meta: "Ciclo inicial · Inauguração Nov/2026",
      badge: "EM BREVE",
      url: "",
      resumo:
        "Inaugurada em 5 de novembro de 2026, a Casa Arthur Sorocaba disponibilizará nesta seção seus balancetes semestrais, relatórios de triagens realizadas e prestações de contas públicas. Assim que os PDFs estiverem prontos, basta vinculá-los no arquivo config.js."
    }
  ]
};
