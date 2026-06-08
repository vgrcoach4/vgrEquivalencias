
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
  "https://jkhqjrgcelqbvzesaszn.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpraHFqcmdjZWxxYnZ6ZXNhc3puIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MDg5OTYsImV4cCI6MjA5NDA4NDk5Nn0.vjO1DbCv5-DLIzH6FgDysODUTWCDdrJT-vbAEGX1Xe4"
);

// 🔐 PROTECCIÓN
async function checkUser() {

  const { data } = await supabase.auth.getSession();

  if (!data.session) {
    window.location.replace("login.html");
  }
}

checkUser();

let alimentos = {};
let alimentosOriginal = {};

// =======================
// 🔥 CARGAR ALIMENTOS
// =======================
async function cargarAlimentos() {

  try {

    const response = await fetch("./alimentos.json");

    alimentosOriginal = await response.json();

    alimentos = {};

    for (const categoria in alimentosOriginal) {
      const grupo = alimentosOriginal[categoria];

      for (const key in grupo) {
        alimentos[key] = grupo[key];
      }
    }

    cargarSelects();
    calcular();
    actualizarTipos();

  } catch (error) {
    console.error("Error cargando alimentos:", error);
  }
}

// =======================
// 🔥 SELECTS
// =======================
function cargarSelects() {

  const baseSelect = document.getElementById("base");
  const altSelect = document.getElementById("alternativa");

  baseSelect.innerHTML = "";
  altSelect.innerHTML = "";

  for (let key in alimentos) {

    const option = document.createElement("option");
    option.value = key;
    option.textContent = alimentos[key].nombre;

    baseSelect.appendChild(option);
    altSelect.appendChild(option.cloneNode(true));
  }
}

// =======================
// 🔥 TIPOS
// =======================
function traducirTipo(tipo) {

  if (tipo === "hc") return "Hidrato";
  if (tipo === "prote") return "Proteína";
  if (tipo === "grasa") return "Grasa";

  return tipo;
}

function actualizarTipos() {

  const base = document.getElementById("base").value;
  const alt = document.getElementById("alternativa").value;

  const baseData = alimentos[base];
  const altData = alimentos[alt];

  const tipoBase = document.getElementById("tipoBase");
  const tipoAlt = document.getElementById("tipoAlt");

  if (!baseData || !altData) return;

  tipoBase.innerText = "Tipo: " + traducirTipo(baseData.tipo);
  tipoAlt.innerText = "Tipo: " + traducirTipo(altData.tipo);
}

// =======================
// 🔥 CALCULAR
// =======================
function calcular() {

  const base =
    document.getElementById("base").value;

  const alt =
    document.getElementById("alternativa").value;

  const cantidadEl =
    document.getElementById("cantidad");

  const objetivoEl =
    document.getElementById("objetivo");

  const resultado =
    document.getElementById("resultado");

  if (!cantidadEl || !objetivoEl) return;

  const cantidad =
    parseFloat(cantidadEl.value);

  const objetivo =
    objetivoEl.value;

  const baseData = alimentos[base];
  const altData = alimentos[alt];

  if (!baseData || !altData) return;

  actualizarTipos();

  if (!cantidad || cantidad <= 0) {

    resultado.innerText = "";
    return;
  }

  // 🚫 VALIDAR TIPOS
  if (baseData.tipo !== altData.tipo) {

    resultado.innerText =
      "⚠️ Elige alimentos del mismo tipo";

    return;
  }

  // =======================
  // 🔥 CONVERTIR UNIDADES A GRAMOS
  // =======================
  let cantidadReal = cantidad;

  if (baseData.gramosUnidad) {

    cantidadReal =
      cantidad * baseData.gramosUnidad;
  }

  let gramosAlt = 0;

  // =======================
  // 🔥 CALORÍAS
  // =======================
  if (objetivo === "kcal") {

    const kcalBase =
      (cantidadReal * baseData.kcal) / 100;

    gramosAlt =
      (kcalBase * 100) / altData.kcal;

  }

  // =======================
  // 🔥 MACROS
  // =======================
  else {

    const valorBase =
      (cantidadReal * (baseData[objetivo] || 0)) / 100;

    const valorAlt =
      altData[objetivo];

    if (!valorAlt) {

      resultado.innerText =
        "Este alimento no tiene ese macronutriente";

      return;
    }

    gramosAlt =
      (valorBase * 100) / valorAlt;
  }

  // =======================
  // 🔥 MOSTRAR EN UNIDADES
  // =======================
  if (altData.gramosUnidad) {

    const unidades =
      gramosAlt / altData.gramosUnidad;

    resultado.innerText =
      `${unidades.toFixed(1)} ${altData.unidadTexto || "unidades"}`;

  }

  // =======================
  // 🔥 MOSTRAR EN GRAMOS
  // =======================
  else {

    resultado.innerText =
      `${gramosAlt.toFixed(1)} g de ${altData.nombre}`;
  }
}
window.invertirAlimentos = function () {

  const baseSelect = document.getElementById("base");
  const altSelect = document.getElementById("alternativa");

  // guardar valores actuales
  const baseValue = baseSelect.value;
  const altValue = altSelect.value;

  // intercambiar
  baseSelect.value = altValue;
  altSelect.value = baseValue;

  // recalcular + actualizar tipos
  calcular();
  actualizarTipos();
};
// =======================
// 🔥 LOGOUT (ARREGLADO)
// =======================
window.logout = async function () {

  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Error logout:", error);
    return;
  }

  window.location.href = "login.html";
};

// =======================
// 🔥 EXPONER FUNCIONES AL HTML
// =======================
window.calcular = calcular;
window.actualizarTipos = actualizarTipos;

// =======================
// 🚀 INICIO
// =======================
cargarAlimentos();