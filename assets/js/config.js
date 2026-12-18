/* Configuração da página. É o único arquivo a mexer para publicar. */
window.RN_CONFIG = {
  // WhatsApp de vendas, com DDI e DDD, só números: (31) 99152-0067.
  whatsapp: "5531991520067",

  // URL do Web App do Google Apps Script ligado à planilha de leads (veja integracao/planilha-leads.gs).
  // Preenchida: as respostas vão para a planilha e o WhatsApp abre com elas escritas.
  // Vazia: só o WhatsApp.
  leadEndpoint: "",

  // ID do Google Tag Manager (GTM-XXXXXXX). Vazio: nenhum rastreamento e nenhum aviso de cookies.
  gtmId: "",

  // Agenda de visitas
  antecedenciaDiasUteis: 5,
  recesso: { inicio: "2026-12-28", fim: "2027-01-04" },
  feriados: ["2026-12-25", "2027-01-01", "2027-02-08", "2027-02-09"]
};
