/* Configuração da página. É o único arquivo a mexer para publicar. */
window.RN_CONFIG = {
  // WhatsApp com DDI e DDD, só números. O (31) 3361-6222 aparece com o ícone do WhatsApp na traseira dos ônibus.
  whatsapp: "553133616222",

  // URL que recebe o formulário (ex.: Web App do Google Apps Script ligado à planilha de leads).
  // Vazio: o pedido é enviado por WhatsApp, com todas as respostas já escritas.
  leadEndpoint: "",

  // ID do Google Tag Manager (GTM-XXXXXXX). Vazio: nenhum rastreamento e nenhum aviso de cookies.
  gtmId: "",

  // Agenda de visitas
  antecedenciaDiasUteis: 5,
  recesso: { inicio: "2026-12-28", fim: "2027-01-04" },
  feriados: ["2026-12-25", "2027-01-01", "2027-02-08", "2027-02-09"]
};
