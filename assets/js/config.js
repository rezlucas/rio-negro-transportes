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
    publico: {},
    pagamento: {},
    prazo: {},
    decisor: {},
    tempo_mercado: {},
    ja_comprou: {}
  },

  // ID do Google Tag Manager (GTM-XXXXXXX). Vazio: nenhum rastreamento e nenhum aviso de cookies.
  gtmId: "",

  // Agenda de visitas
  antecedenciaDiasUteis: 5,
  recesso: { inicio: "2026-12-28", fim: "2027-01-04" },
  feriados: ["2026-12-25", "2027-01-01", "2027-02-08", "2027-02-09"]
};
