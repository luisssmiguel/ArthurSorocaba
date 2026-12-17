(() => {
  "use strict";

  const cfg = window.CASA_ARTHUR_CONFIG;
  if (!cfg) return;

  const state = {
    frequencia: "unica",
    valor: 50
  };

  /* Helpers */
  const formatBRL = (val) => {
    const num = Number(val) || 0;
    return num.toLocaleString("pt-BR", {
      minimumFractionDigits: num % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
  };

  const buildWhatsAppUrl = (mensagem) => {
    const num = cfg.instituicao.whatsappNumero.replace(/\D/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(mensagem)}`;
  };

  const showToast = (msg) => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  };

  const copyText = async (text, successMsg) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(successMsg);
    } catch {
      showToast("Não foi possível copiar automaticamente. Selecione o texto manualmente.");
    }
  };

  const getImpactDescription = (valor, freq) => {
    const exact = cfg.doacao.opcoesValores.find((o) => o.valor === Number(valor));
    if (exact) {
      return freq === "mensal" ? exact.descricaoMensal : exact.descricaoUnica;
    }
    if (Number(valor) >= 200) {
      return "Fortalece a manutenção mensal da sede e a rede voluntária de apoio às famílias atípicas.";
    }
    if (Number(valor) >= 80) {
      return "Apoia o acolhimento social, organização de laudos e cestas para famílias cadastradas.";
    }
    return "Contribui diretamente para o acolhimento gratuito de famílias de crianças com doenças raras.";
  };

  /* Mobile Drawer */
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Panoramic Green Donation Module */
  const optionsContainer = document.getElementById("donation-options");
  const customAmountInput = document.getElementById("custom-amount");
  const donateCtaBtn = document.getElementById("hero-donate-submit");
  const donateRecapEl = document.getElementById("donation-recap");
  const freqButtons = document.querySelectorAll("[data-freq]");

  const renderDonationRibbon = () => {
    if (optionsContainer) {
      optionsContainer.innerHTML = "";
      cfg.doacao.opcoesValores.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const selected = Number(state.valor) === opt.valor;
        btn.className = `amount-pill${selected ? " is-selected" : ""}`;
        btn.setAttribute("aria-pressed", String(selected));
        btn.textContent = `R$ ${formatBRL(opt.valor)}`;
        btn.addEventListener("click", () => {
          state.valor = opt.valor;
          if (customAmountInput) customAmountInput.value = String(opt.valor);
          renderDonationRibbon();
        });
        optionsContainer.appendChild(btn);
      });
    }

    freqButtons.forEach((btn) => {
      const active = btn.dataset.freq === state.frequencia;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const valorSeguro = Math.max(5, Number(state.valor) || 0);
    const sufixo = state.frequencia === "mensal" ? "/mês" : "";

    if (donateCtaBtn) {
      donateCtaBtn.textContent = `Contribuir com R$ ${formatBRL(valorSeguro)}${sufixo} →`;
    }
    if (donateRecapEl) {
      donateRecapEl.innerHTML = `<strong>Com R$ ${formatBRL(valorSeguro)}${sufixo}:</strong> ${getImpactDescription(valorSeguro, state.frequencia)}`;
    }
  };

  freqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.frequencia = btn.dataset.freq;
      renderDonationRibbon();
    });
  });

  if (customAmountInput) {
    customAmountInput.addEventListener("input", () => {
      const cleaned = customAmountInput.value.replace(/[^\d.,]/g, "").replace(",", ".");
      const parsed = parseFloat(cleaned);
      state.valor = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
      renderDonationRibbon();
    });
  }

  /* Interactive Tabs ("Como Fazer Parte") */
  const tabButtons = document.querySelectorAll("[data-tab]");
  const tabPanels = document.querySelectorAll('[role="tabpanel"]');
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = `panel-${btn.dataset.tab}`;
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });

  /* Native <dialog> Light-Dismiss */
  const setupDialog = (dialog) => {
    if (!dialog) return;
    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });
    dialog.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => dialog.close());
    });
  };

  const donateDialog = document.getElementById("donate-dialog");
  const participateDialog = document.getElementById("participate-dialog");
  const infoDialog = document.getElementById("info-dialog");
  const lightboxDialog = document.getElementById("lightbox-dialog");
  [donateDialog, participateDialog, infoDialog, lightboxDialog].forEach(setupDialog);

  /* Image Lightbox Viewer */
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDownload = document.getElementById("lightbox-download");

  const openLightbox = (src, title) => {
    if (!lightboxDialog || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || "Material oficial Casa Arthur Sorocaba";
    if (lightboxTitle) lightboxTitle.textContent = title || "Material Oficial";
    if (lightboxDownload) {
      lightboxDownload.href = src;
      lightboxDownload.download = src.split("/").pop() || "casa-arthur.jpg";
    }
    lightboxDialog.showModal();
  };

  document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxTitle);
    });
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxTitle);
        }
      });
    }
  });

  /* Donation Modal */
  const openDonateModal = (customVal, customFreq, motivo) => {
    if (!donateDialog) return;
    const valor = Math.max(5, Number(customVal ?? state.valor) || 50);
    const freq = customFreq || state.frequencia;
    const freqLabel = freq === "mensal" ? "Apoio mensal recorrente" : "Doação única";
    const sufixo = freq === "mensal" ? "/mês" : "";

    const amountEl = document.getElementById("modal-donate-amount");
    const freqEl = document.getElementById("modal-donate-freq");
    const pixArea = document.getElementById("modal-pix-area");
    const waLink = document.getElementById("modal-donate-whatsapp");

    if (amountEl) amountEl.textContent = `R$ ${formatBRL(valor)}${sufixo}`;
    if (freqEl) freqEl.textContent = motivo ? `${freqLabel} · ${motivo}` : freqLabel;

    const chavePix = (cfg.doacao.chavePix || "").trim();
    if (pixArea) {
      if (chavePix) {
        pixArea.innerHTML = `
          <div class="pix-key-box">
            <div>
              <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">
                Chave PIX (${cfg.doacao.tipoChavePix}) · ${cfg.doacao.titularConta}
              </div>
              <code>${chavePix}</code>
            </div>
            <button type="button" class="btn btn--forest btn--sm" id="btn-copy-pix">Copiar PIX</button>
          </div>
          ${
            cfg.doacao.banco
              ? `<p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 0.75rem;">
                   <strong>Dados bancários:</strong> ${cfg.doacao.banco} · Ag. ${cfg.doacao.agencia} · Conta ${cfg.doacao.conta}
                 </p>`
              : ""
          }
        `;
        const copyBtn = document.getElementById("btn-copy-pix");
        if (copyBtn) {
          copyBtn.addEventListener("click", () => copyText(chavePix, "Chave PIX oficial copiada!"));
        }
      } else {
        pixArea.innerHTML = `
          <div class="security-callout">
            <strong>Confirmação segura pelo canal oficial:</strong> para proteger todos os doadores contra golpes de PIX, confirme a chave atualizada da <strong>${cfg.instituicao.razaoSocial}</strong> (CNPJ <strong>${cfg.instituicao.cnpj}</strong>) diretamente no WhatsApp oficial <strong>${cfg.instituicao.whatsappFormatado}</strong>.
          </div>
        `;
      }
    }

    const msg = `Olá! Gostaria de contribuir com a Associação Beneficente Casa Arthur Sorocaba (CNPJ ${cfg.instituicao.cnpj}) com uma ${freq === "mensal" ? "doação mensal" : "doação única"} de R$ ${formatBRL(valor)}${motivo ? ` (${motivo})` : ""}. Pode me confirmar os dados oficiais de PIX/depósito?`;
    if (waLink) waLink.href = buildWhatsAppUrl(msg);

    donateDialog.showModal();
  };

  if (donateCtaBtn) donateCtaBtn.addEventListener("click", () => openDonateModal());

  document.querySelectorAll("[data-open-donate]").forEach((el) => {
    el.addEventListener("click", () => {
      openDonateModal(
        el.dataset.donateValue ? Number(el.dataset.donateValue) : state.valor,
        el.dataset.donateFreq || state.frequencia,
        el.dataset.donateReason || ""
      );
    });
  });

  const copyCnpjBtn = document.getElementById("btn-copy-cnpj");
  if (copyCnpjBtn) {
    copyCnpjBtn.addEventListener("click", () => {
      copyText(cfg.instituicao.cnpj, "CNPJ 62.630.051/0001-54 copiado!");
    });
  }

  /* Participate / Family Triage / Volunteer Modal */
  const participateForm = document.getElementById("participate-form");
  const participateTipo = document.getElementById("part-tipo");
  const participateTitle = document.getElementById("participate-dialog-title");

  document.querySelectorAll("[data-open-participate]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!participateDialog) return;
      if (participateTipo && el.dataset.participateType) {
        participateTipo.value = el.dataset.participateType;
      }
      if (participateTitle && el.dataset.participateTitle) {
        participateTitle.textContent = el.dataset.participateTitle;
      }
      participateDialog.showModal();
    });
  });

  if (participateForm) {
    participateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("part-nome")?.value.trim() || "";
      const tipo = document.getElementById("part-tipo")?.value || "";
      const telefone = document.getElementById("part-telefone")?.value.trim() || "";
      const detalhes = document.getElementById("part-detalhes")?.value.trim() || "";

      if (!nome) {
        showToast("Por favor, informe seu nome.");
        return;
      }

      const linhas = [
        "Olá, equipe da Casa Arthur Sorocaba!",
        `*Assunto:* ${tipo}`,
        `*Nome:* ${nome}`,
        telefone ? `*Telefone/WhatsApp:* ${telefone}` : "",
        detalhes ? `*Mensagem:* ${detalhes}` : ""
      ].filter(Boolean);

      window.open(buildWhatsAppUrl(linhas.join("\n")), "_blank", "noopener,noreferrer");
      participateDialog.close();
      participateForm.reset();
      showToast("Abrindo o WhatsApp oficial da Casa Arthur...");
    });
  }

  /* Transparency Documents & Info Modal */
  const docListEl = document.getElementById("transparency-doc-list");
  const infoTitleEl = document.getElementById("info-dialog-title");
  const infoBodyEl = document.getElementById("info-dialog-body");

  const openInfoModal = (title, html) => {
    if (!infoDialog) return;
    if (infoTitleEl) infoTitleEl.textContent = title;
    if (infoBodyEl) infoBodyEl.innerHTML = html;
    infoDialog.showModal();
  };

  if (docListEl) {
    docListEl.innerHTML = "";
    cfg.transparencia.forEach((doc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "doc-item";
      btn.innerHTML = `
        <div>
          <div class="doc-item__title">${doc.titulo}</div>
          <div class="doc-item__meta">${doc.meta}</div>
        </div>
        <span class="doc-item__badge">${doc.badge}</span>
      `;
      btn.addEventListener("click", () => {
        if (doc.url) {
          window.open(doc.url, "_blank", "noopener,noreferrer");
        } else {
          openInfoModal(
            doc.titulo,
            `<p style="margin-top:0;color:var(--ink-muted);line-height:1.65;">${doc.resumo}</p>
             <div style="margin-top:1.25rem;">
               <a class="btn btn--primary btn--sm" href="${buildWhatsAppUrl(`Olá! Gostaria de solicitar informações sobre: ${doc.titulo}`)}" target="_blank" rel="noopener noreferrer">
                 Solicitar via WhatsApp oficial
               </a>
             </div>`
          );
        }
      });
      docListEl.appendChild(btn);
    });
  }

  document.querySelectorAll("[data-open-lgpd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openInfoModal(
        "Privacidade & LGPD",
        `<p style="margin-top:0;color:var(--ink-muted);line-height:1.65;">
           Este site institucional da <strong>${cfg.instituicao.razaoSocial}</strong> (CNPJ ${cfg.instituicao.cnpj}) não coleta dados sensíveis em servidores externos nem utiliza rastreadores publicitários.
         </p>
         <p style="color:var(--ink-muted);line-height:1.65;">
           Os formulários enviam sua mensagem diretamente pelo WhatsApp oficial (${cfg.instituicao.whatsappFormatado}), preservando sua autonomia conforme a LGPD (Lei nº 13.709/2018).
         </p>`
      );
    });
  });

  document.querySelectorAll("[data-open-antigolpe]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const doc = cfg.transparencia.find((d) => d.id === "antigolpe");
      if (!doc) return;
      openInfoModal(
        doc.titulo,
        `<p style="margin-top:0;color:var(--ink-muted);line-height:1.65;">${doc.resumo}</p>
         <ul style="padding-left:1.15rem;color:var(--ink);line-height:1.75;font-size:0.92rem;">
           <li><strong>CNPJ oficial:</strong> ${cfg.instituicao.cnpj}</li>
           <li><strong>WhatsApp oficial:</strong> ${cfg.instituicao.whatsappFormatado}</li>
           <li><strong>Instagram da Casa:</strong> ${cfg.instituicao.instagramCasaHandle}</li>
           <li><strong>Campanha do Arthur (separada):</strong> arthursorocaba.com.br e ${cfg.instituicao.instagramCampanhaHandle}</li>
         </ul>`
      );
    });
  });

  /* Floating Helper Drawer */
  const helperToggle = document.getElementById("floating-helper-btn");
  const helperPanel = document.getElementById("helper-panel");
  const helperClose = document.getElementById("helper-close");
  const helperReply = document.getElementById("helper-reply");

  const quickAnswers = {
    cadastro:
      "O cadastro para famílias de crianças e adolescentes com doenças raras é 100% gratuito e presencial na Rua Lima, 88 — Jardim América, de segunda a sexta, das 8h às 16h. Você também pode tirar dúvidas no WhatsApp (15) 99100-0270.",
    endereco:
      "Nossa sede fica na Rua Lima, 88 — Jardim América, Sorocaba - SP. Funcionamos de segunda a sexta-feira, das 8h às 16h.",
    voluntario:
      "Recebemos profissionais voluntários (psicologia, fisioterapia, serviço social, fonoaudiologia, direito) e voluntários gerais! Use a aba 'Voluntariado & Saúde' ou chame no WhatsApp (15) 99100-0270.",
    separacao:
      "A Associação Beneficente Casa Arthur Sorocaba (CNPJ 62.630.051/0001-54) apoia famílias com doenças raras e possui contas e gestão totalmente separadas da campanha do tratamento do Arthur (arthursorocaba.com.br)."
  };

  if (helperToggle && helperPanel) {
    helperToggle.addEventListener("click", () => {
      const open = helperPanel.classList.toggle("is-open");
      helperToggle.setAttribute("aria-expanded", String(open));
    });
  }

  if (helperClose && helperPanel && helperToggle) {
    helperClose.addEventListener("click", () => {
      helperPanel.classList.remove("is-open");
      helperToggle.setAttribute("aria-expanded", "false");
    });
  }

  document.querySelectorAll("[data-helper-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.helperTopic;
      if (helperReply && quickAnswers[topic]) {
        helperReply.textContent = quickAnswers[topic];
      }
    });
  });

  /* Share */
  document.querySelectorAll("[data-share-site]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const shareData = {
        title: "Casa Arthur Sorocaba — Esperança e Acolhimento a Doenças Raras",
        text: "Conheça a Associação Beneficente Casa Arthur Sorocaba: acolhimento e orientação 100% gratuitos para famílias de crianças e adolescentes com doenças raras.",
        url: window.location.href
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          // Cancelado
        }
      }
      copyText(
        `${shareData.text} Instagram: ${cfg.instituicao.instagramCasa}`,
        "Link e mensagem copiados para compartilhar!"
      );
    });
  });

  /* Privacy Banner */
  const cookieBanner = document.getElementById("cookie-banner");
  const cookieAccept = document.getElementById("cookie-accept");
  if (cookieBanner && cookieAccept) {
    if (!window.localStorage.getItem("casa_arthur_privacy_ack")) {
      cookieBanner.hidden = false;
    }
    cookieAccept.addEventListener("click", () => {
      window.localStorage.setItem("casa_arthur_privacy_ack", "1");
      cookieBanner.hidden = true;
    });
  }

  renderDonationRibbon();
})();
