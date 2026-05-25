# 🐒 EL MONITO SALVAJE — Biblioteca de Mangas

Biblioteca online de mangas y comics, completamente en un solo archivo HTML. Sin backend, sin base de datos, funciona directo en el navegador.

---

## 🚀 Cómo usar

Simplemente abre el archivo `el-monito-salvaje.html` en cualquier navegador moderno. No necesita instalación ni servidor.

---

## 🔑 Credenciales de Admin

| Usuario | Contraseña |
|---------|------------|
| `admin` | `admin123` |

---

## ✨ Funciones

### Para todos los usuarios
- 🔍 Buscador por título y género
- 🎭 Filtro por género (Acción, Aventura, Romance, Comedia, Terror, Fantasía, Sci-Fi, Slice of Life, Shonen, Seinen, **+18**)
- 📂 Filtro por tipo de archivo (Imagen / PDF)
- 📖 Visor de mangas integrado (imágenes y PDFs)

### Para usuarios registrados
- 📤 Subida de archivos: **JPG · PNG · GIF · WEBP · PDF · CBZ · CBR · ZIP · RAR**
- Las subidas van a una cola de revisión hasta que el admin las apruebe

### Para el Admin
- ⚙️ Panel de control completo
- 📊 Estadísticas en tiempo real (mangas, pendientes, usuarios, aprobados)
- ✅ Aprobar o 🗑 rechazar subidas pendientes
- 📤 Publicar contenido directamente sin revisión
- 👥 Lista de usuarios registrados

---

## 📁 Estructura de archivos

```
el-monito-salvaje.html   ← Aplicación completa (todo en uno)
index.css                ← Estilos extraídos
index.js                 ← Lógica extraídos
README.md                ← Este archivo
```

---

## 🎨 Tecnologías

- HTML5 / CSS3 / JavaScript puro (Vanilla JS)
- Fuentes: **Bangers** + **Nunito** (Google Fonts)
- Sin frameworks, sin dependencias externas
- Todo el contenido se guarda en memoria (se reinicia al recargar)

---

## 📌 Notas

- Al recargar la página, el contenido subido se pierde (no hay backend).
- Para persistencia real, conectar a una base de datos o usar `localStorage`.
- El logo usa la imagen incluida directamente como base64.

---

## 🐒 Créditos

Diseñado y desarrollado con ❤️ para **El Monito Salvaje**.
