//Variaveis de configuração
const OWNER_INITIALS   = "LL";
const OWNER_NAME_FIRST = "Luis";
const OWNER_NAME_LAST  = "Leal";
const OWNER_FULL       = OWNER_NAME_FIRST + " " + OWNER_NAME_LAST;
const WHATSAPP_NUMBER  = "5586988543239";

/* =============================================
   FUNÇÕES
============================================= */
function buildWALink(msg) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg || "Olá, quero solicitar um orçamento!");
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-initials]").forEach(el => el.textContent = OWNER_INITIALS);
  document.querySelectorAll("[data-first]").forEach(el => el.textContent = OWNER_NAME_FIRST);
  document.querySelectorAll("[data-last]").forEach(el => el.textContent = OWNER_NAME_LAST);
  document.querySelectorAll("[data-full]").forEach(el => el.textContent = OWNER_FULL);
  document.querySelectorAll("[data-wa]").forEach(el => el.href = buildWALink());
  document.title = OWNER_FULL + " — Criação de Sites Profissionais";
});