
/* =========================================================
   1. CONSTRUIR A MENSAGEM DA ENCOMENDA
   ========================================================= */

function construirMensagem(d) {
  const linhas = linhasCarrinho();
  const total = linhas.reduce((s, l) => s + l.subtotal, 0);

  const nomeProduto = (l) =>
    l.nome.pt && l.nome.zh && l.nome.pt !== l.nome.zh
      ? `${l.nome.pt} / ${l.nome.zh}`
      : (l.nome.pt || l.nome.zh);

  return [
    "NOVO PEDIDO / 新订单", "",
    "Produtos / 商品:",
    ...linhas.map(l =>
      `- ${l.qtd} x ${nomeProduto(l)} (${euros(l.subtotal)})`
    ),
    "",
    `Total / 合计: ${euros(total)}`,
    "",
    "Dados do cliente / 客户信息:",
    `Nome / 姓名: ${d.nome}`,
    "NIF / 税号: " + (d.nif || "N/A"),
    `Morada / 地址: ${d.morada}, ${d.codigo_postal} ${d.localidade}`,
    `Telemóvel / 手机: ${d.telefone}`,
    `Email / 邮箱: ${d.email || "N/A"}`,
    d.notas ? `Notas / 备注: ${d.notas}` : ""
  ].filter((l, i, arr) => l !== "" || arr[i - 1] !== "").join("\n");
}


/* =========================================================
   2. ENVIAR ENCOMENDA POR WHATSAPP
   ========================================================= */

function enviarWhatsApp() {
  const d = validar();
  if (!d) return;

  const msg = construirMensagem(d);

  if (noWeChat) {
    // O WeChat bloqueia a abertura de outras apps.
    copiar(msg);
    aviso(t("wechatWhats").replace("{numero}", CONFIG.whatsapp), "");
    return;
  }

  window.open(
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`,
    "_blank"
  );

  aviso(t("abriuWhats"), "ok");
}


/* =========================================================
   3. ENVIAR ENCOMENDA POR EMAIL
   ========================================================= */

async function enviarEmail() {
  const d = validar();
  if (!d) return;

  const mensagem = construirMensagem(d);
  const e = CONFIG.emailjs;

  if (e.publicKey && e.serviceId && e.templateId) {
    try {
      aviso(t("aEnviar"), "");

      await emailjs.send(
        e.serviceId,
        e.templateId,
        {
          mensagem,
          nome: d.nome,
          email_cliente: d.email || CONFIG.emailDestino,
          to_email: CONFIG.emailDestino
        },
        { publicKey: e.publicKey }
      );

      aviso(t("enviado"), "ok");

      Object.keys(carrinho).forEach(k => delete carrinho[k]);

      mostrarCarrinho();
      $("#formulario").reset();

    } catch (err) {
      console.error("Erro ao enviar email:", err);
      aviso(t("erroEnvio"), "erro");
    }

  } else {
    window.location.href =
      `mailto:${CONFIG.emailDestino}?subject=${encodeURIComponent("Novo pedido / 新订单: " + d.nome)}&body=${encodeURIComponent(mensagem)}`;

    aviso(t("abriuEmail"), "ok");
  }
}
