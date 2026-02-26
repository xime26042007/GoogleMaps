# 📌 GUÍA: Crear Iconos Personalizados en PowerPoint para Google Maps

## ✅ Objetivo
Crear iconos PNG personalizados en PowerPoint y usarlos como marcadores en Google Maps/OpenStreetMap.

---

## 🎨 Paso 1: Crear los Iconos en PowerPoint

### **Opción A: Crear Formas Personalizadas**

1. **Abre PowerPoint** y crea una presentación en blanco
2. **Ve a Insertar → Formas**
3. **Elige una forma base** (círculo, rectángulo, etc.)
   - Para marcadores: **Forma personalizada o círculo**
4. **Dibuja la forma** en la diapositiva
5. **Personaliza:**
   - Color de relleno (ej: rosa #F06292)
   - Color del borde (blanco o gris)
   - Grosor del borde (2-3 px)
6. **Agrega un símbolo dentro:**
   - Insertar → Cuadro de texto
   - Escribe un emoji o símbolo (ej: 🏛️, 🌳, 📚)
   - Aumenta el tamaño de fuente (48pt+)
   - Centra el texto en la forma

### **Opción B: Usar Iconos en Internet**

1. **Ve a Insertar → Imagen**
2. **Busca un icono online** (Unsplash, Pexels, Icons8)
3. **Descargalo**
4. **Inserta en PowerPoint**
5. **Redimensiona** a ~200x200 px

### **Ejemplo de Diseño:**
```
Layer 1 (Fondo): Círculo rosa #F06292, 200x200px
Layer 2 (Borde): Círculo blanco, 190x190px, sin relleno
Layer 3 (Icono): Emoji de 150px de alto
```

---

## 💾 Paso 2: Exportar como Imagen PNG

### **Metodo 1: Seleccionar y Exportar (Recomendado)**

1. **Selecciona tu icono** (click en el borde de la forma)
2. **Click derecho → Guardar como imagen**
3. **Elige formato: PNG** (soporte transparencia)
4. **Nombre:** `icono-cultural.png`
5. **Carpeta:** `GoogleMaps/img/` (crea esta carpeta)
6. **Resolución:** 108 DPI (suficiente)

### **Metodo 2: Exportar toda la Diapositiva**

1. **Archivo → Exportar**
2. **Elige PNG**
3. **Resolucion:** 150-200 DPI
4. **Selecciona "Exportar solo la diapositiva actual"**
5. **Luego corta la imagen con editor (Paint, Photoshop, etc.)**

### **Metodo 3: Convertir Diapositiva Online**

1. **Guarda la diapositiva como imagen** (Archivo > Guardar como imagen)
2. **Usa un conversor online:**
   - https://pptx2image.com/
   - https://cloudconvert.com/

---

## 🗂️ Paso 3: Organizar Archivos PNG

Estructura recomendada:

```
GoogleMaps/
├── index.html
├── openstreetmap.html
├── css/
│   └── estilos.css
├── js/
│   └── mapa.js
├── data/
│   └── ubicaciones.json
└── img/                    ← NUEVA CARPETA
    ├── icono-cultural.png
    ├── icono-parque.png
    ├── icono-comercio.png
    ├── icono-educacion.png
    ├── icono-gastronomia.png
    ├── icono-religioso.png
    ├── icono-museo.png
    └── icono-recreacion.png
```

---

## 🔄 Paso 4: Incorporar los PNG en el Código

### **En `js/mapa.js` (Google Maps):**

Reemplaza las URLs de iconos con las rutas locales:

```javascript
const iconosPorCategoria = {
    cultural: 'img/icono-cultural.png',
    parque: 'img/icono-parque.png',
    comercio: 'img/icono-comercio.png',
    educacion: 'img/icono-educacion.png',
    gastronomia: 'img/icono-gastronomia.png',
    religioso: 'img/icono-religioso.png',
    museo: 'img/icono-museo.png',
    recreacion: 'img/icono-recreacion.png'
};
```

### **En `openstreetmap.html` (OpenStreetMap):**

En la sección de Iconos del script:

```javascript
const iconosPorCategoria = {
    cultural: '🏛️',
    parque: '🌳',
    comercio: '🛍️',
    educacion: '📚',
    gastronomia: '🍽️',
    religioso: '⛪',
    museo: '🏺',
    recreacion: '🚴'
};
```

O crear iconos HTML/SVG:

```javascript
function crearIconoPersonalizado(categoria) {
    return L.divIcon({
        html: `<img src="img/icono-${categoria}.png" style="width:40px; height:40px;">`,
        iconSize: [40, 40],
        popupAnchor: [0, -20]
    });
}
```

---

## 📐 Especificaciones Técnicas para los PNG

### **Tamaño Recomendado:**
- **Ancho x Alto:** 48x48 px a 64x64 px (Google Maps)
- **Para Leaflet:** 40x40 px a 50x50 px

### **Propiedades:**
- **Formato:** PNG (soporte transparencia)
- **Fondo:** Transparente 
- **Colores:** RGB
- **DPI:** 96-150 (suficiente para web)

### **Checklist PNG:**
- ✅ Fondo transparente (sin blanco)
- ✅ Icono centrado
- ✅ Sin sombreado excesivo
- ✅ Grosor de líneas legible (2-3 px)
- ✅ Alto contraste

---

## 🎯 Ejemplo: Crear Icono "Cultura"

### **Paso a Paso:**
1. **PowerPoint:** Nuevo documento
2. **Insertar → Formas → Elipse**
3. **Dibujar círculo** ~200x200
4. **Formato:**
   - Relleno: #662D91 (morado)
   - Borde: Blanco, 3px
5. **Insertar Cuadro de Texto**
   - Texto: "🏛️"
   - Tamaño: 100pt
   - Color: Blanco
   - Centrado
6. **Alinear el texto** al centro del círculo
7. **Seleccionar todo** (Ctrl+A)
8. **Click derecho → Guardar como imagen**
9. **Formato:** PNG
10. **Nombre:** `icono-cultural.png`
11. **Carpeta:** `GoogleMaps/img/`
12. **Guardar**

---

## 🔗 Referencias de Herramientas

### **Para PowerPoint:**
- [Microsoft Office (Oficial)](https://www.microsoft.com/office)
- [PowerPoint Online (Gratuito)](https://www.office.com/)

### **Para Editar PNG:**
- [Photoshop](https://www.adobe.com/products/photoshop.html)
- [Gimp (Gratuito)](https://www.gimp.org/)
- [Paint.NET (Gratuito)](https://www.getpaint.net/)
- [Canva (Online)](https://www.canva.com/)

### **Para Convertir:**
- [CloudConvert](https://cloudconvert.com/)
- [Online-Convert](https://image.online-convert.com/)
- [Zamzar](https://www.zamzar.com/)

### **Iconos Gratuitos:**
- [Icons8](https://icons8.com/)
- [Flaticon](https://www.flaticon.com/)
- [Material Design Icons](https://fonts.google.com/icons)

---

## 🧪 Probar los Iconos

1. **Abre `index.html`** en tu navegador
2. **Verifica que los marcadores** aparezcan con tus PNG
3. **Prueba diferentes vistas** del mapa
4. **Haz click en marcadores** para ver las imágenes en las ventanas emergentes

Si los iconos no aparecen:
- Revisa **console del navegador** (F12)
- Verifica que **la ruta sea correcta**
- Asegúrate que los **PNG estén en la carpeta `/img`**
- Prueba abriendo el PNG directamente en navegador

---

## 💡 Consejos Profesionales

1. **Mantén consistencia:** Usa el mismo tamaño y estilo para todos
2. **Legibilidad:** Prueba a diferentes zooms del mapa
3. **Contraste:** Asegura legibilidad sobre cualquier fondo
4. **Optimización:** Comprime las imágenes para web
   - Usa [TinyPNG](https://tinypng.com/)
   - Herramienta de compresión sin pérdida
5. **Versionado:** Guarda en carpeta separada los originales de PowerPoint

---

## 🚀 Alternativa: Crear Iconos SVG

### **SVG = Escalable sin pérdida de calidad**

Ejemplo simple:
```svg
<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <circle cx="32" cy="32" r="30" fill="#F06292" stroke="white" stroke-width="2"/>
  <text x="32" y="40" font-size="32" text-anchor="middle" fill="white">🏛️</text>
</svg>
```

**Ventajas:**
- ✅ Escalable perfectamente
- ✅ Archivo muy pequeño
- ✅ Editable con código
- ✅ Sin dependencias de archivos

**Desventajas:**
- ⚠️ Requiere conocimiento técnico

---

## ❓ Preguntas Frecuentes

**P: ¿Puedo usar emojis directamente sin PNG?**  
R: Sí, pero los emojis varían según el navegador. Los PNG son más consistentes.

**P: ¿Qué tamaño máximo puede tener el PNG?**  
R: Para web: máximo 100KB por imagen. Idealmente < 20KB.

**P: ¿Puedo usar gradientes en los iconos?**  
R: Sí, pero mantén el archivo < 30KB. Usa herramientas de compresión.

**P: ¿Funciona en navegadores antiguos?**  
R: PNG es compatible con todos. SVG solo en navegadores modernos.

---

**¡Listo! Ya puedes crear y usar tus propios iconos personalizados. 🎨✨**
