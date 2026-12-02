"use strict";

const chaveSessao = "barbearia-da-esquina";
const login = document.querySelector("#login");
const areaCliente = document.querySelector("#area-cliente");

function iniciarLogin() {
  const usuario = document.querySelector("#usuario");
  const senha = document.querySelector("#senha");
  const erro = document.querySelector("#erro");
  const mostrar = document.querySelector("#mostrar-senha");

  mostrar.addEventListener("click", () => {
    const revelar = senha.type === "password";
    senha.type = revelar ? "text" : "password";
    mostrar.textContent = revelar ? "Ocultar" : "Mostrar";
  });

  login.addEventListener("input", () => {
    erro.textContent = "";
  });

  login.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (usuario.value.trim().toLowerCase() !== "cliente" || senha.value !== "123456") {
      erro.textContent = "Usuário ou senha incorretos.";
      senha.focus();
      return;
    }

    try {
      sessionStorage.setItem(chaveSessao, "ativa");
    } catch {
      erro.textContent = "Abra o site pelo GitHub Pages ou Live Server para usar o login.";
      return;
    }

    login.reset();
    location.assign("barbearia.html");
  });
}

function iniciarBarbearia() {
  const temSessao = () => {
    try {
      return sessionStorage.getItem(chaveSessao) === "ativa";
    } catch {
      return false;
    }
  };

  function verificarSessao() {
    const ativa = temSessao();
    areaCliente.hidden = !ativa;
    if (!ativa) {
      location.replace("index.html");
    }
    return ativa;
  }

  if (!verificarSessao()) return;
  window.addEventListener("pageshow", verificarSessao);

  document.querySelector("#sair").addEventListener("click", (evento) => {
    evento.preventDefault();
    sessionStorage.removeItem(chaveSessao);
    areaCliente.hidden = true;
    location.replace("index.html");
  });

  const form = document.querySelector("#form-agendamento");
  const nome = document.querySelector("#nome");
  const servico = document.querySelector("#servico");
  const data = document.querySelector("#data");
  const resultado = document.querySelector("#resultado");

  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, "0");
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  data.min = `${hoje.getFullYear()}-${mes}-${dia}`;

  document.querySelectorAll("[data-servico]").forEach((link) => {
    link.addEventListener("click", () => {
      servico.value = link.dataset.servico;
      resultado.textContent = "";
    });
  });

  form.addEventListener("input", () => {
    nome.setCustomValidity("");
    resultado.textContent = "";
  });

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!nome.value.trim()) {
      nome.setCustomValidity("Digite seu nome.");
      nome.reportValidity();
      return;
    }

    const pedido = servico.selectedOptions[0].textContent;
    const dataFormatada = data.value.split("-").reverse().join("/");
    resultado.textContent = `Simulação concluída para ${nome.value.trim()}: ${pedido}, em ${dataFormatada}.`;
    form.reset();
  });
}

if (login) iniciarLogin();
if (areaCliente) iniciarBarbearia();
