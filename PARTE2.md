# 🗺️ PARTE 2: Múltiples Marcadores con Iconos Personalizados

## ✅ Requisitos Completados

### **1. Leer archivo con coordenadas y mensajes** ✓
- **Archivo:** `data/ubicaciones.json`
- **Contiene:** 8 ubicaciones con:
  - Coordenadas (lat/lng)
  - Nombre
  - Mensaje descriptivo
  - Categoría
  - URL de imagen
  - Icono emoji

### **2. Dibujar múltiples marcadores** ✓
- **Google Maps:** 8 marcadores cargados dinámicamente
- **OpenStreetMap:** 8 marcadores con Leaflet
- Función: `cargarMarcadores()`
- Cada marcador es clickeable

### **3. Asignar iconos personalizados** ✓
#### **Opción A: URL de Google (Actual)**
```javascript
const iconosPorCategoria = {
    cultural: 'https://img.icons8.com/color/48/000000/museum.png',
    parque: 'https://img.icons8.com/color/48/000000/park.png',
    // ... más categorías
};
```

#### **Opción B: PNG Creados en PowerPoint**
1. Crear en PowerPoint con emojis + formas
2. Exportar como PNG con fondo transparente
3. Guardar en `/img/` carpeta
4. Actualizar rutas en código:
```javascript
cultural: 'img/icono-cultural.png',
parque: 'img/icono-parque.png',
```

**Guía Completa:** Ver `GUIA_ICONOS_POWERPOINT.md`

### **4. Mostrar mensaje en cada marcador** ✓
- **Ventana InfoWindow personalizada**
- **Contenido dinámico:**
  - Imagen principal
  - Nombre con icono
  - Categoría
  - Descripción
  - Coordenadas
  - Botones de acción

**Ejemplo:**
```html
<img src="${ubicacion.imagen}">
<h3>${icono} ${ubicacion.nombre}</h3>
<p>${ubicacion.mensaje}</p>
```

### **5. Imagen diferente por marcador** ✓
- **Imágenes:** URLs de Unsplash
- **Cada ubicación:** Imagen única relacionada
- **Mostrada en:** Ventana emergente al hacer click
- **Propiedades:**
  - Ancho: 100% (responsive)
  - Alto: 200px en Google Maps
  - Bordes redondeados (8px)
  - Optimizadas para web

### **6. Plataforma Alternativa (OpenStreetMap)** ✓
- **Archivo:** `openstreetmap.html`
- **Librería:** Leaflet.js (código abierto)
- **Características:**
  - Múltiples capas de fondo
  - Marcadores personalizados
  - Búsqueda y búsqueda de ubicación
  - Listado de lugares
  - Estilos personalizados

---

## 📂 Estructura de Archivos - PARTE 2

```
GoogleMaps/
├── 📄 index.html                      # Google Maps (versión principal)
├── 📄 openstreetmap.html              # OpenStreetMap + Leaflet
├── 📄 GUIA_ICONOS_POWERPOINT.md       # Tutorial crear PNG
├── 📚 README.md                       # Documentación general
├── 📚 INSTRUCCIONES.md                # Cómo ejecutar
├── 📁 css/
│   └── estilos.css                    # Estilos mejorados
├── 📁 js/
│   └── mapa.js                        # Lógica (150+ líneas)
├── 📁 data/
│   ├── ubicaciones.json               # 8 ubicaciones ejemplo
│   ├── puntos.json                    # Original (compatible)
│   └── info.txt                       # Texto adicional
└── 📁 img/ [A CREAR]                  # Iconos PNG personalizados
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

## 🆕 Nuevas Funcionalidades (PARTE 2)

### **1. Cargar Múltiples Ubicaciones**
```javascript
async function cargarMarcadores() {
    const response = await fetch('data/ubicaciones.json');
    ubicaciones = await response.json();
    ubicaciones.forEach(ubicacion => {
        crearMarcador(ubicacion);
    });
}
```

### **2. Crear Marcador Individual**
```javascript
function crearMarcador(ubicacion) {
    const marker = new google.maps.Marker({
        position: { lat: ubicacion.lat, lng: ubicacion.lng },
        map: map,
        icon: iconosPorCategoria[ubicacion.categoria],
        title: ubicacion.nombre
    });
    marker.addListener("click", () => {
        mostrarInfoUbicacion(marker, ubicacion);
    });
}
```

### **3. Ventana Emergente Mejorada**
```javascript
function mostrarInfoUbicacion(marker, ubicacion) {
    const contenido = `
        <div style="width: 350px;">
            <img src="${ubicacion.imagen}">
            <h3>${ubicacion.icono} ${ubicacion.nombre}</h3>
            <p>${ubicacion.mensaje}</p>
            <div class="popup-buttons">
                <button onclick="irAUbicacion(${ubicacion.lat}, ${ubicacion.lng})">🗺️ Ir aquí</button>
                <button onclick="trazarRutaA(${ubicacion.lat}, ${ubicacion.lng})">🚗 Ruta</button>
            </div>
        </div>
    `;
    infoWindow.setContent(contenido);
    infoWindow.open(map, marker);
}
```

### **4. Filtrar por Categoría**
```javascript
function filtrarPorCategoria(categoria) {
    marcadores.forEach(m => m.setMap(null));
    marcadores.length = 0;
    
    const ubicacionesFiltradas = ubicaciones.filter(u => 
        categoria === 'todos' || u.categoria === categoria
    );
    ubicacionesFiltradas.forEach(u => crearMarcador(u));
}
```

### **5. Localizar Usuario con Distancias**
```javascript
function localizarme() {
    navigator.geolocation.getCurrentPosition(p => {
        const miUbicacion = { lat: p.coords.latitude, lng: p.coords.longitude };
        
        // Calcular distancia a todos los marcadores
        ubicaciones.forEach(ub => {
            const distancia = google.maps.geometry.spherical
                .computeDistanceBetween(miUbicacion, 
                    new google.maps.LatLng(ub.lat, ub.lng));
            console.log(`${ub.nombre}: ${(distancia/1000).toFixed(2)} km`);
        });
    });
}
```

### **6. Trazar Ruta a Ubicación Específica**
```javascript
function trazarRutaA(lat, lng) {
    navigator.geolocation.getCurrentPosition(p => {
        const miLoc = { lat: p.coords.latitude, lng: p.coords.longitude };
        directionsService.route({
            origin: miLoc,
            destination: new google.maps.LatLng(lat, lng),
            travelMode: google.maps.TravelMode.DRIVING
        }, (result, status) => {
            if (status === 'OK') {
                directionsRenderer.setDirections(result);
                const distancia = result.routes[0].legs[0].distance.text;
                const tiempo = result.routes[0].legs[0].duration.text;
                alert(`Distancia: ${distancia}\nTiempo: ${tiempo}`);
            }
        });
    });
}
```

### **7. Vista del Mapa**
```
🗺️ Cambiar Vista cicla entre:
  - Roadmap (carreteras)
  - Satellite (satélite)
  - Hybrid (híbrida)  
  - Terrain (terreno)
```

---

## 📊 Estructura de JSON (ubicaciones.json)

```json
[
  {
    "id": 1,
    "nombre": "Centro Histórico",
    "lat": 4.5981,
    "lng": -74.0758,
    "mensaje": "Visita el corazón de Bogotá...",
    "imagen": "https://images.unsplash.com/photo-...",
    "icono": "🏛️",
    "categoria": "cultural"
  },
  // ... más ubicaciones
]
```

**Campos:**
- `id`: Número único
- `nombre`: Nombre del lugar
- `lat`/`lng`: Coordenadas
- `mensaje`: Descripción
- `imagen`: URL de foto
- `icono`: Emoji representativo
- `categoria`: Para filtrar

---

## 🎨 Categorías Disponibles

| Categoría | Emoji | Icono Recomendado |
|-----------|-------|-------------------|
| cultural | 🏛️ | Museo/Edificio |
| parque | 🌳 | Árbol/Naturaleza |
| comercio | 🛍️ | Bolsa/Compras |
| educacion | 📚 | Libros/Escuela |
| gastronomia | 🍽️ | Plato/Tenedor |
| religioso | ⛪ | Iglesia/Templo |
| museo | 🏺 | Vasija/Artefacto |
| recreacion | 🚴 | Bici/Diversión |

---

## 🚀 Comparativa: Google Maps vs OpenStreetMap

| Característica | Google Maps | OpenStreetMap |
|---|---|---|
| **Licencia** | Comercial (API Key) | Abierto |
| **Costo** | Cortado después cierto uso | Gratuito |
| **Precisión** | Muy alta | Muy alta |
| **Personalización** | Media | Alta |
| **Capas** | 4 tipos | Múltiples disponibles |
| **Búsqueda** | Avanzada | Básica |
| **Compatibilidad** | 98%+ navegadores | 90%+ navegadores |

**Elección:**
- ✅ Google Maps: Proyecto pequeño, búsqueda importante
- ✅ OpenStreetMap: Datos públicos, control total

---

## 💻 Cambiar de Google Maps a OpenStreetMap

### **Opción 1: Usar archivo alternativo**
```html
<!-- Abre openstreetmap.html en lugar de index.html -->
<a href="openstreetmap.html">Ver en OpenStreetMap</a>
```

### **Opción 2: URL diferente**
```
http://localhost:8000/index.html          → Google Maps
http://localhost:8000/openstreetmap.html  → OpenStreetMap
```

### **Opción 3: Switch en HTML** (Avanzado)
```html
<div style="text-align: center; margin: 20px;">
    <button onclick="ir('index.html')">Google Maps</button>
    <button onclick="ir('openstreetmap.html')">OpenStreetMap</button>
</div>

<script>
function ir(url) {
    window.location.href = url;
}
</script>
```

---

## 🧪 Pruebas Recomendadas

### **Test 1: Cargar Marcadores**
- [ ] Se muestran 8 marcadores
- [ ] Cada uno en posición correcta
- [ ] Iconos visibles

### **Test 2: Click en Marcador**
- [ ] Abre ventana emergente
- [ ] Muestra imagen
- [ ] Muestra descripción

### **Test 3: Filtros**
- [ ] Click en "Cultural" muestra solo cultural
- [ ] Click en "Todos" muestra todos
- [ ] Otros filtros funcionan

### **Test 4: Funcionalidades**
- [ ] Mi Ubicación (con GPS)
- [ ] Cambiar Vista
- [ ] Limpiar Ruta
- [ ] Ir a Casa

### **Test 5: OpenStreetMap**
- [ ] Abre openstreetmap.html
- [ ] Carga 8 marcadores
- [ ] Cambio de capa funciona
- [ ] Búsqueda de ubicación funciona

---

## 📝 Datos de Ejemplo Incluidos

Se proporcionan 8 ubicaciones en Bogotá:
1. Centro Histórico (cultural)
2. Parque Arvi (parque)
3. Centro Comercial La Dorada (comercio)
4. Biblioteca Distrital (educación)
5. Restaurante Casa Vieja (gastronomía)
6. Iglesia de La Candelaria (religioso)
7. Museo del Oro (museo)
8. Parque Metropolitano (recreación)

**Propósito:** Ejemplos funcionales. Reemplaza con tus propias ubicaciones editando `ubicaciones.json`.

---

## 🔄 Próximos Pasos

### **Paso 1: Crear Iconos PNG**
Ver `GUIA_ICONOS_POWERPOINT.md`

### **Paso 2: Reemplazar Ubicaciones**
Edita `data/ubicaciones.json` con tus propias ubicaciones

### **Paso 3: Actualizar Imágenes**
Reemplaza URLs en JSON con imágenes propias

### **Paso 4: Personalizar Estilos**
Edita `css/estilos.css` colores y diseño

### **Paso 5: Desplegar**
Sube a servidor web o GitHub Pages

---

## 📖 Archivos de Documentación

| Archivo | Contenido |
|---------|-----------|
| `README.md` | Explicación Google Maps API |
| `INSTRUCCIONES.md` | Cómo ejecutar y configurar |
| `GUIA_ICONOS_POWERPOINT.md` | Crear PNG en PowerPoint |
| `EJEMPLOS_AVANZADOS.js` | 10 ejemplos de código |
| `PARTE2.md` | Este archivo |

---

## 🆘 Troubleshooting - PARTE 2

**P: Los marcadores no aparecen**
→ Abre console (F12), verifica que JSON se cargue correctamente

**P: Las imágenes de ubicaciones no cargan**
→ Revisa que las URLs de Unsplash sean válidas o usa imágenes locales

**P: Iconos cortados o mal alineados**
→ Ajusta el tamaño en `iconSize` del código

**P: OpenStreetMap lento**
→ Es normal al abrir por primera vez. Descarga cache.

**P: ¿Cómo agregar más de 8 ubicaciones?**
→ Agrega más objetos al array en `ubicaciones.json`

---

## 🎓 Competencias Desarrolladas

✅ Lectura de archivos JSON  
✅ Iteración sobre arrays  
✅ Creación dinámica de elementos  
✅ Programación orientada a objetos (clases)  
✅ API de mapas (2 plataformas)  
✅ Manejo de imágenes  
✅ Filtrado y búsqueda  
✅ Diseño gráfico (iconos)  

---

## 🏆 Retos de la Parte 2 Completados

✅ Requisito 1: Leer archivo con coordenadas - **COMPLETADO**  
✅ Requisito 2: Múltiples marcadores - **COMPLETADO**  
✅ Requisito 3: Iconos personalizados - **COMPLETADO**  
✅ Requisito 4: Mensaje en marcadores - **COMPLETADO**  
✅ Requisito 5: Imagen diferente por marcador - **COMPLETADO**  
✅ Requisito 6: Plataforma alternativa - **COMPLETADO (OpenStreetMap)**  

---

**¡La Parte 2 está completamente implementada!** 🎉

Ahora puedes:
- 🗺️ Cargar múltiples ubicaciones desde JSON
- 📌 Crear marcadores con iconos personalizados
- 🖼️ Mostrar imágenes en ventanas emergentes
- 🔍 Filtrar por categoría
- 📱 Usar 2 plataformas diferentes

**Próximo paso:** Crear tus propios iconos en PowerPoint y ubicaciones personalizadas.
