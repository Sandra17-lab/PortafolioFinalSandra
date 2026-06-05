# Portafolio - Sandra Yaretzy Villegas Santana

Portafolio personal desarrollado con HTML5, CSS3 y JavaScript vanilla.

## Estructura de archivos

```
portafolio-sandra/
├── index.html       ← Página principal (toda la estructura)
├── styles.css       ← Estilos completos (responsive, dark theme)
├── script.js        ← Interactividad (menú, accordion, animaciones)
├── img/             ← Carpeta para imágenes de certificados
│   └── (poner aquí tus certificados: certificado1.jpg, etc.)
└── README.md        ← Este archivo
```

## Cómo agregar tus certificados

1. Copia tus imágenes a la carpeta `img/` (ej. `certificado1.jpg`)
2. En `index.html`, busca los bloques `<div class="cert-placeholder">` y reemplaza cada uno por:

```html
<img src="img/certificado1.jpg" alt="Certificado de [nombre del curso] - Sandra Yaretzy Villegas Santana" />
```

---

## Instrucciones para subir a Railway

### 1. Inicializar Git (si no lo has hecho)

```bash
git init
git add .
git commit -m "Primera versión del portafolio"
```

### 2. Crear repositorio en GitHub

Ve a [github.com/new](https://github.com/new) y crea un repositorio llamado `PortafolioSandra`.

### 3. Subir el código

```bash
git remote add origin https://github.com/Sandra17-lab/PortafolioSandra.git
git branch -M main
git push -u origin main
```

### 4. Desplegar en Railway

1. Ve a [railway.app](https://railway.app) e inicia sesión con GitHub.
2. Haz clic en **New Project → Deploy from GitHub repo**.
3. Selecciona el repositorio `PortafolioSandra`.
4. Railway detectará que es un sitio estático y generará automáticamente una URL pública tipo:

```
https://portafoliosandra.up.railway.app
```

### 5. (Opcional) Configurar dominio personalizado

Desde el panel de Railway → Settings → Domains, puedes agregar un dominio propio.

---

## Tecnologías usadas

- HTML5 semántico
- CSS3 (variables, grid, flexbox, animaciones)
- JavaScript vanilla (Intersection Observer, accordion accesible)
- Font Awesome 6 (íconos)
- Google Fonts: Inter + Fira Code

## Personalización rápida

| Qué cambiar | Dónde |
|---|---|
| Colores principales | Variables `--color-primary` en `styles.css` |
| Foto de perfil | Reemplaza el `.avatar-circle` en `index.html` por un `<img>` |
| Agregar más proyectos | Duplica un `<article class="project-card">` en `index.html` |
| Agregar más habilidades | Duplica un `.skill-card` en `index.html` |
