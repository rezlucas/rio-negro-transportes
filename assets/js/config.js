/* Configuração da página. É o único arquivo a mexer para publicar. */
window.RN_CONFIG = {
  // WhatsApp de vendas, com DDI e DDD, só números: (31) 99152-0067.
  whatsapp: "5531991520067",

  // URL do Web App do Apps Script da planilha "Tegrus <> Rio Negro: Acompanhamento de leads" (termina em /exec).
  // Preenchida: as respostas vão para a planilha e o WhatsApp abre com elas escritas.
  // Vazia: só o WhatsApp.
  leadEndpoint: "https://script.google.com/macros/s/AKfycbyPORlpKri74gF5TsMXePg1qis2HEifdCWg4ygdmorsKAQH6KlJYAw9w5P8x0B0vvHNGQ/exec",
  // Chave do formulário: na planilha, menu Rio Negro > Mostrar chave do formulário.
  leadChave: "21180050-4705-4315-99f2-b55b1199d129",

  // Tradução das respostas da página para as opções da aba "Listas" da planilha.
  // Resposta que não está aqui vai como foi escrita; se não bater com a lista, o script a põe em Observações.
  planilha: {
    publico: { "Outro uso": "Outros" },
    pagamento: { "Em até 3 parcelas": "Parcelado (até 3x)", "Quero conversar": "A definir" },
    prazo: { "De 30 a 60 dias": "31 a 60 dias", "Estou pesquisando": "Sem prazo" },
    decisor: { "Eu, sou dono ou sócio": "Sim", "Eu e outra pessoa": "Sim", "Outra pessoa": "Não", "Sou corretor ou intermediário": "Não" },
    // "De 2 a 5 anos" e "De 5 a 10 anos" vão como estão: entram na coluna quando a lista da planilha tiver essas opções.
    tempo_mercado: { "Ainda não atuo, vou começar agora": "Começando agora", "Menos de 2 anos": "Até 2 anos", "Mais de 10 anos": "Mais de 10 anos", "Não se aplica (uso próprio, como motor home)": "Uso particular" },
    ja_comprou: { "Não, será o primeiro": "Não" }
  },

  // ID do Google Tag Manager (GTM-XXXXXXX). Vazio: nenhum rastreamento e nenhum aviso de cookies.
  gtmId: "GTM-MQG2FW9T",

  // Agenda de visitas: dias da semana (0 = domingo, 2 = terça, 3 = quarta) e horário
  diasDeVisita: [2, 3],
  horarioDeVisita: "das 10h às 13h",
  antecedenciaDiasUteis: 5,
  recesso: { inicio: "2026-12-28", fim: "2027-01-04" },
  feriados: ["2026-12-25", "2027-01-01", "2027-02-08", "2027-02-09"]
};
