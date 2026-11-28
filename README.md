# 🧭 Laboratorio de Instrumentación CBU 2024

**Curso de instrumentación CBU 2024 · Desarrollo personal y emocional · Liderazgo**
30 de noviembre al 4 de diciembre de 2026 · Instructor: M. en Doc. Adriel López Sánchez

Laboratorio digital para trabajar las tres actividades del curso de instrumentación:

| Página | Actividad | Qué hace el docente |
|---|---|---|
| `index.html` | Portal | Se registra, ve su avance y la ruta de la semana |
| `a1-boveda.html` | **A1 · 25%** Bóveda del MCCEMS | 25 tarjetas (las 25 preguntas del cuestionario oficial), cada una con explicación. 1 / 0.6 / 0.2 pts según el intento, 5 vidas, comodines y retos relámpago (memorama y clasificación). 2 intentos oficiales, se registra el mejor. Constancia PNG con código de verificación. |
| `verificar.html` | Instructor | Comprueba el código de verificación de una constancia A1. |
| `a2-secuencia.html` | **A2 · 50%** Taller de secuencia | Revisa un ejemplo resuelto aleatorio (temas novedosos, ajenos a la asignatura), llena su lienzo con los campos del formato oficial, se autoevalúa con la rúbrica y descarga en Word, PNG o PDF. |
| `a3-bitacora.html` | **A3 · 25%** Bitácora de reflexión | Responde las tres preguntas y su compromiso de mejora, se autoevalúa con la lista de cotejo y descarga en Word o PNG. |

## 🎨 Diseño
Interfaz oscura tipo panel de control (Space Grotesk · Inter · JetBrains Mono). Las ilustraciones isométricas de `assets/img/` se modelaron y renderizaron en Blender 5.3 (Cycles).

## 🗂️ Estructura
```
index.html · a1-boveda.html · a2-secuencia.html · a3-bitacora.html
assets/lab.css        estilos compartidos
assets/lab.js         registro, barra superior, descargas (PNG / Word)
assets/a1-data.js     tarjetas, memorama y clasificaciones de la A1 (editable)
assets/a2-ejemplos.js ejemplos resueltos de secuencia (editable)
assets/img/           renders 3D del laboratorio y sus estaciones
```

## 🔒 Notas
- El avance se guarda en el navegador de cada docente (`localStorage`); no se envían datos a ningún servidor.
- El repositorio **no incluye** el programa de estudios ni la planeación didáctica: los docentes transcriben esos datos de las capturas mostradas en la sesión.
- Los elementos curriculares de los ejemplos de la A2 son ilustrativos.
- Contenidos de la A1 basados en SEP-SEMS-COSFAC (2025), *Marco Curricular Común de la Educación Media Superior. Modelo Educativo 2025*.
