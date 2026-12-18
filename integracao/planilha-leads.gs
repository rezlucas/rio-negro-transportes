/**
 * Recebe o formulário da página de seminovos e grava uma linha na planilha de leads.
 *
 * Como instalar (uma vez, com a conta dona da planilha):
 * 1. Abra a planilha > Extensões > Apps Script. Apague o que houver e cole este arquivo.
 * 2. Confira ABA_ID abaixo: é o número depois de "gid=" no link da aba que recebe os leads.
 * 3. Implantar > Nova implantação > tipo "App da Web".
 *    Executar como: Eu. Quem pode acessar: Qualquer pessoa.
 * 4. Autorize, copie a URL que termina em /exec e cole em assets/js/config.js, no campo leadEndpoint.
 * Ao mudar este código depois: Implantar > Gerenciar implantações > editar > Nova versão (a URL não muda).
 *
 * As respostas entram pela linha 1 da aba (cabeçalhos). Se a aba estiver vazia, o script cria os
 * cabeçalhos de CAMPOS. Se a aba já tiver colunas, cada resposta vai para a coluna de mesmo nome
 * (sem diferenciar maiúsculas e acentos) ou para um dos apelidos listados. Colunas sem par ficam em branco.
 */
const ABA_ID = 1961224252;

// [campo enviado pela página, cabeçalho padrão, ...outros nomes aceitos para a coluna]
const CAMPOS = [
  ['recebido_em', 'Data do lead', 'data', 'data/hora', 'carimbo de data/hora', 'recebido em'],
  ['nome', 'Nome', 'nome completo', 'cliente'],
  ['whatsapp', 'WhatsApp', 'telefone', 'celular', 'fone', 'contato'],
  ['cidade', 'Cidade', 'cidade e estado', 'cidade/uf', 'localidade'],
  ['cnpj_cpf', 'CNPJ/CPF', 'cnpj', 'cpf', 'documento'],
  ['modelo', 'Modelo de interesse', 'modelo', 'veículo', 'veiculo de interesse', 'ônibus'],
  ['quantidade', 'Quantidade', 'qtd', 'unidades'],
  ['uso', 'Uso', 'para que vai usar', 'finalidade', 'aplicação'],
  ['pagamento', 'Pagamento', 'forma de pagamento', 'condição de pagamento'],
  ['data_visita', 'Data da visita', 'visita', 'data desejada', 'agendamento'],
  ['prazo', 'Prazo de compra', 'prazo', 'quando pretende comprar'],
  ['decisor', 'Quem decide', 'quem decide a compra', 'decisor'],
  ['tempo_transporte', 'Tempo no transporte', 'há quanto tempo atua no transporte', 'experiência no transporte'],
  ['experiencia', 'Já comprou ônibus usado', 'já comprou', 'experiência'],
  ['novidades', 'Receber novidades', 'novidades', 'aceita novidades'],
  ['utm_source', 'utm_source', 'origem', 'fonte'],
  ['utm_medium', 'utm_medium', 'mídia', 'meio'],
  ['utm_campaign', 'utm_campaign', 'campanha'],
  ['utm_content', 'utm_content', 'anúncio', 'conteúdo'],
  ['utm_term', 'utm_term', 'termo'],
  ['veiculo_id', 'ID do veículo', 'veiculo_id'],
  ['pagina', 'Página', 'url']
];

const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const limpa = v => {
  const s = String(v == null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s; // impede que o texto vire fórmula
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d.nome || !d.whatsapp) return resposta({ ok: false, erro: 'faltam nome e WhatsApp' });

    d.recebido_em = new Date();
    d.data_visita = d.data ? d.data.split('-').reverse().join('/') : '';

    lock.waitLock(10000);
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheets().find(s => s.getSheetId() === ABA_ID);
    if (!aba) throw new Error('Aba ' + ABA_ID + ' não encontrada');

    let cab = aba.getLastColumn() ? aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0] : [];
    if (!cab.some(String)) {
      cab = CAMPOS.map(c => c[1]);
      aba.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold');
      aba.setFrozenRows(1);
    }

    const linha = cab.map(h => {
      const n = norm(h);
      const c = CAMPOS.find(c => c.slice(1).some(a => norm(a) === n) || norm(c[0]) === n);
      if (!c) return '';
      return c[0] === 'recebido_em' ? d.recebido_em : limpa(d[c[0]]);
    });
    aba.appendRow(linha);
    return resposta({ ok: true });
  } catch (err) {
    console.error(err);
    return resposta({ ok: false, erro: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

const resposta = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

/** Rode uma vez pelo editor (Executar > testar) para conferir a gravação antes de publicar. */
function testar() {
  doPost({ postData: { contents: JSON.stringify({
    nome: 'Teste', whatsapp: '(31) 90000-0000', cidade: 'Contagem, MG', modelo: 'Comil Campione 3.25 2018/19',
    quantidade: '1', uso: 'Fretamento', pagamento: 'À vista', data: '2027-01-12', prazo: 'Até 30 dias',
    decisor: 'Eu, sou dono ou sócio', tempo_transporte: 'De 2 a 5 anos', experiencia: 'Sim', novidades: 'Não', pagina: 'teste'
  }) } });
}
