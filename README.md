# Ficha Rápida APS

Extensiones de navegador de código abierto para **reducir el tiempo de registro en la ficha clínica electrónica** en la Atención Primaria de Salud (APS) de Chile. Así, el equipo de salud puede dedicar más tiempo a mirar al paciente, examinarlo y construir un vínculo terapéutico.

> Proyecto iniciado en el CESFAM Santa Laura (El Bosque, Santiago). Abierto a cualquier centro de salud que quiera usarlo, adaptarlo o contribuir.

## ¿Qué hace?

Muchas fichas electrónicas de APS (por ejemplo, RAYEN) se completan copiando y pegando plantillas de texto plano que luego se rellenan a mano. **Ficha Rápida APS** reemplaza ese proceso por formularios estructurados:

1. Eliges una plantilla (por ejemplo, *Control cardiovascular*).
2. Llenas los campos. Algunos se calculan solos, como el IMC o si la PA está en meta.
3. La extensión arma el texto del registro. Las líneas sin datos se omiten.
4. Presionas **Copiar** y lo pegas en la ficha.

## Privacidad primero

- **Ningún dato sale de tu navegador.** No hay servidores, analítica ni llamadas a APIs externas, tampoco a servicios de inteligencia artificial.
- **No se guardan datos de pacientes.** Al cerrar la ventana, el formulario se borra.
- La extensión **no lee ni modifica** la ficha clínica. Solo genera texto para que tú lo pegues.

## Instalación (modo desarrollador)

Funciona en navegadores basados en Chromium: Chrome, Brave y Edge.

1. Descarga este repositorio (**Code → Download ZIP**) y descomprímelo.
2. Abre `chrome://extensions` (o `brave://extensions`).
3. Activa **Modo de desarrollador**.
4. Haz clic en **Cargar descomprimida** y selecciona la carpeta `extension/`.
5. Fija el ícono de la extensión en la barra del navegador.

## Plantillas

Las plantillas son archivos JSON en `extension/plantillas/`. Para agregar una:

1. Crea un archivo `mi-plantilla.json` siguiendo el formato de `control-cardiovascular.json`.
2. Agrega su nombre a `plantillas/index.json`.

Cada plantilla define:
- `campos`: los datos que se piden. Tipos disponibles: `text`, `number`, `select`, `textarea` y `calculado`.
- `salida`: las líneas del texto final, con `{{id_del_campo}}` donde va cada dato. Una línea se omite si alguno de sus campos queda vacío.

> ⚠️ Las plantillas incluidas son **ejemplos**. Cada equipo clínico debe revisarlas y validarlas según sus protocolos locales y las orientaciones técnicas vigentes del MINSAL.

## Hoja de ruta

- [ ] Plantilla de control cardiovascular (estrategia HEARTS)
- [ ] Plantilla de examen de medicina preventiva (EMPA)
- [ ] Plantillas del modelo ECICEP para multimorbilidad
- [ ] Plantillas para otros estamentos: enfermería, nutrición, kinesiología y TENS
- [ ] Editor de plantillas sin necesidad de editar JSON
- [ ] Medición del tiempo ahorrado por atención

## Contribuir

Médicos, enfermeras y cualquier integrante del equipo de salud pueden aportar, aunque no sepan programar. Puedes proponer una plantilla o una mejora abriendo un *Issue*.

## Licencia

[MIT](LICENSE). Libre de usar, modificar y compartir.

---

*Este proyecto no está afiliado a RAYEN ni a ningún proveedor de fichas clínicas.*
