function generar() {

  const nombre = document.getElementById("nombre").value;

  const kcal = document.getElementById("kcal").value;

  const prote = document.getElementById("prote").value;

  const hc = document.getElementById("hc").value;

  const grasas = document.getElementById("grasas").value;

  const tipo = document.getElementById("tipo").value;

  // 🔥 clave automática
  const key = nombre
    .toLowerCase()
    .replaceAll(" ", "");

  const json = `
"${key}": {
  "nombre": "${nombre}",
  "kcal": ${kcal},
  "prote": ${prote},
  "hc": ${hc},
  "grasas": ${grasas},
  "tipo": "${tipo}"
},
`;

  document.getElementById("resultado").innerText = json;
}