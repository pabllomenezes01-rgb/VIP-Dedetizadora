/**
 * VIP Dedetizadora — Configurações centrais do site.
 * Edite APENAS este arquivo para atualizar telefone, WhatsApp, endereço,
 * redes sociais e região de atendimento em todo o site.
 *
 * Tudo marcado como "<PREENCHER>" é um placeholder e deve ser substituído
 * pela informação real da empresa antes da publicação.
 */
window.VIP_CONFIG = {
  nomeEmpresa: "VIP Dedetizadora",

  // Número do WhatsApp em formato internacional, somente dígitos.
  // Exemplo real: "5511987654321" (55 + DDD + número)
  whatsappNumero: "+55 41 9777-8440",

  // Mensagem pré-definida enviada ao clicar nos botões de WhatsApp.
  whatsappMensagemPadrao:
    "Olá! Gostaria de solicitar um orçamento com a VIP Dedetizadora.",

  telefoneExibicao: "(41) 3398-0453 / (41) 3382-0544",

  email: "dedetizadoravip@outlook.com",

  endereco: "Rua Terezinha Emídia Farias da Silva, nº 10 - Borda do Campo, São José dos Pinhais/PR - CEP 83075-468",

  regiaoAtendimento: "todo o estado do Paraná",

  redesSociais: {
    instagram: "",
    facebook: "",
  },

  horarioAtendimento: "<PREENCHER_HORARIO_DE_ATENDIMENTO>",
};

/** Monta a URL do WhatsApp a partir do número e mensagem configurados. */
window.buildWhatsAppLink = function (mensagem) {
  var numero = window.VIP_CONFIG.whatsappNumero.replace(/\D/g, "");
  var texto = encodeURIComponent(
    mensagem || window.VIP_CONFIG.whatsappMensagemPadrao
  );
  return "https://wa.me/" + numero + "?text=" + texto;
};
