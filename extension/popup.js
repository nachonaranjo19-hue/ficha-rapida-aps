// Ficha Rápida APS — todo se procesa en el navegador; no se envían ni guardan datos.

const CALCULOS = {
  imc(v) {
    const peso = parseFloat(v.peso);
    const tallaM = parseFloat(v.talla) / 100;
    if (!peso || !tallaM) return "";
    return (peso / (tallaM * tallaM)).toFixed(1);
  },
  pa_meta(v) {
    const pas = parseFloat(v.pas);
    const pad = parseFloat(v.pad);
    if (!pas || !pad) return "";
    return pas < 140 && pad < 90 ? "Sí" : "No";
  }
};

const $ = (id) => document.getElementById(id);
let plantillas = [];
let actual = null;

async function cargarPlantillas() {
  const indice = await (await fetch("plantillas/index.json")).json();
  plantillas = await Promise.all(
    indice.map(async (archivo) => (await fetch(`plantillas/${archivo}`)).json())
  );
  const selector = $("selector-plantilla");
  plantillas.forEach((p, i) => selector.add(new Option(p.nombre, i)));
  selector.addEventListener("change", () => mostrar(plantillas[selector.value]));
  mostrar(plantillas[0]);
}

function mostrar(plantilla) {
  actual = plantilla;
  const form = $("formulario");
  form.innerHTML = "";
  for (const campo of plantilla.campos) {
    const caja = document.createElement("div");
    caja.className = "campo" + (campo.ancho ? " ancho" : "");
    const label = document.createElement("label");
    label.htmlFor = "f-" + campo.id;
    label.textContent = campo.label + " ";
    if (campo.unidad) {
      const u = document.createElement("span");
      u.className = "unidad";
      u.textContent = `(${campo.unidad})`;
      label.append(u);
    }
    caja.append(label, crearControl(campo));
    form.append(caja);
  }
  actualizar();
}

function crearControl(campo) {
  let el;
  if (campo.tipo === "select") {
    el = document.createElement("select");
    campo.opciones.forEach((o) => el.add(new Option(o || "—", o)));
  } else if (campo.tipo === "textarea") {
    el = document.createElement("textarea");
    el.rows = 2;
  } else {
    el = document.createElement("input");
    el.type = campo.tipo === "number" ? "number" : "text";
    if (campo.tipo === "calculado") {
      el.readOnly = true;
      el.tabIndex = -1;
      el.className = "calculado";
    }
  }
  el.id = "f-" + campo.id;
  el.dataset.campo = campo.id;
  el.addEventListener("input", actualizar);
  return el;
}

function leerValores() {
  const v = {};
  for (const campo of actual.campos) {
    if (campo.tipo !== "calculado") v[campo.id] = $("f-" + campo.id).value.trim();
  }
  for (const campo of actual.campos) {
    if (campo.tipo === "calculado") {
      const fn = CALCULOS[campo.calculo];
      v[campo.id] = fn ? fn(v) : "";
      $("f-" + campo.id).value = v[campo.id];
    }
  }
  return v;
}

// Cada línea de salida se incluye solo si todos sus campos tienen valor.
function generarTexto(v) {
  return actual.salida
    .filter((linea) => {
      const usados = [...linea.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
      return usados.every((id) => v[id]);
    })
    .map((linea) => linea.replace(/\{\{(\w+)\}\}/g, (_, id) => v[id]))
    .join("\n");
}

function actualizar() {
  $("texto-salida").value = generarTexto(leerValores());
}

$("btn-copiar").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("texto-salida").value);
  $("aviso").textContent = "Copiado ✓";
  setTimeout(() => ($("aviso").textContent = ""), 1500);
});

$("btn-limpiar").addEventListener("click", () => {
  $("formulario").reset();
  actualizar();
});

cargarPlantillas();
