# 🗺️ Google Maps Explorer - Documentación Completa

## 📋 Descripción del Proyecto

Este proyecto es una aplicación web interactiva que integra **Google Maps API** para mostrar ubicaciones, calcular rutas, obtener direcciones y explorar mapas con múltiples funcionalidades.

---

## 🔍 ¿Qué es Google Maps API?

### **Google Maps Platform**
Es una plataforma de Google que proporciona herramientas poderosas para integrar mapas interactivos en aplicaciones web y móviles.

### **Características principales:**
- 📍 **Google Maps JavaScript API**: Incrustar mapas en sitios web
- 🔎 **Places API**: Búsqueda de lugares y autocomplete
- 🚗 **Directions API**: Cálculo de rutas entre puntos
- 📍 **Geocoding API**: Convertir direcciones a coordenadas y viceversa
- 🔢 **Geometry Library**: Cálculos geométricos (distancias, áreas, etc.)

### **Ventajas:**
✅ Interfaz intuitiva y responsiva  
✅ Actualizaciones en tiempo real  
✅ Múltiples capas de mapas (satélite, híbrida, terreno)  
✅ Información detallada de lugares  
✅ Integración con otros servicios de Google  

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|-----------|-----|
| **HTML5** | Estructura de la página |
| **CSS3** | Estilos y diseño responsivo |
| **JavaScript** | Lógica e interactividad |
| **Google Maps API** | Funcionalidad de mapas |
| **JSON** | Almacenamiento de coordenadas |
| **Geolocation API** | Ubicación del usuario |

---

## 📁 Estructura del Proyecto

```
GoogleMaps/
├── index.html           # Página principal
├── css/
│   └── estilos.css     # Estilos personalizados
├── js/
│   └── mapa.js         # Lógica de Google Maps
└── data/
    ├── puntos.json     # Coordenadas principales
    └── info.txt        # Información del marcador
```

---

## ✨ Funcionalidades Implementadas

### **1️⃣ Lectura de Datos Externos**
- Carga coordenadas desde `puntos.json`
- Lee información desde `info.txt`
- Datos mostrados en ventanas emergentes

### **2️⃣ Personalización de Marcadores**
```javascript
marker = new google.maps.Marker({
    position: casaPos,
    icon: 'https://img.icons8.com/color/48/000000/kawaii-cupcake.png',
    animation: google.maps.Animation.DROP,
    title: "Punto de Interés"
});
```

### **3️⃣ Mensaje Interactivo**
- Ventanas de información (InfoWindow) personalizadas
- Información dinámica basada en ubicación
- Botones dentro de ventanas emergentes

### **4️⃣ Tres Funcionalidades Adicionales**

#### **A) 📍 Localizar al Usuario con Cálculo de Distancia**
```javascript
function localizarme()
```
- Obtiene ubicación actual del dispositivo
- Calcula distancia hasta el marcador
- Muestra distancia en kilómetros
- Solicita permisos de geolocalización

#### **B) 🗺️ Cambiar Vistas del Mapa**
```javascript
function cambiarVista()
```
- Cicla entre 4 vistas diferentes:
  - **Roadmap**: Mapa de carreteras
  - **Satellite**: Vista satélite
  - **Hybrid**: Combinación satélite + carreteras
  - **Terrain**: Modo terreno

#### **C) 🚗 Trazar Rutas y Calcular Distancias**
```javascript
function trazarRuta()
```
- Calcula ruta desde ubicación actual al destino
- Modo: DRIVING (conducción)
- Muestra:
  - Distancia total
  - Tiempo estimado
  - Línea azul en el mapa

#### **D) 🗑️ Limpiar Rutas**
```javascript
function limpiarRuta()
```
- Elimina la ruta trazada del mapa
- Permite comenzar una nueva navegación

#### **E) 📮 Ver Dirección Completa**
```javascript
function obtenerDireccion(latlng)
```
- Convierte coordenadas a dirección legible
- Usa Geocoding inverso
- Muestra en ventana emergente

#### **F) 🏠 Ir a Casa**
```javascript
function irACasa()
```
- Vuelve a la ubicación principal
- Zoom nivel máximo
- Limpia rutas previas

#### **G) 🔍 Búsqueda de Lugares**
- Autocomplete en barra de búsqueda
- Obtiene información de Google Places
- Actualiza marcador y mapa automáticamente

---

## 🔑 Clave API y Configuración

### **Para que funcione, necesitas:**
1. **Clave de API de Google**: [Google Cloud Console](https://console.cloud.google.com/)

### **En el archivo `index.html`:**
```html
<script src="https://maps.googleapis.com/maps/api/js?key=TU_CLAVE_AQUI&libraries=places,geometry&callback=initMap" async defer></script>
```

### **Librerías necesarias:**
- `places`: Para búsqueda de lugares
- `geometry`: Para cálculos de distancia

---

## 📊 Estructura de Datos

### **puntos.json**
```json
{
  "lat": 4.6097,
  "lng": -74.0817,
  "nombre": "Punto de Control",
  "mensaje": "Este es el marcador cargado desde tu base de datos JSON."
}
```

### **info.txt**
```
Nombre: mi hogar
Mensaje: ¡Los mejores de la ciudad te esperan aquí!
```

---

## 🎨 Personalización de Estilos

### **Colores principales:**
- Primario: `#f06292` (Rosa)
- Secundario: `#d63384` (Morado)
- Fondo: Gradiente rosa

### **Componentes personalizados:**
- Botones con efectos hover
- Entrada de búsqueda redondeada
- Mapa con borde y sombra
- Diseño responsivo

---

## 🚀 Cómo Usar

1. **Clona o descarga el proyecto**
2. **Abre `index.html` en un navegador moderno**
3. **¡Explora las funcionalidades!**

### **Botones disponibles:**
- 🏠 **Ir a mi Casa**: Vuelve a la ubicación principal
- 📍 **¿Dónde estoy?**: Muestra tu ubicación y distancia
- 🗺️ **Cambiar Vista**: Cicla entre vistas del mapa
- 🚗 **Trazar Ruta**: Calcula ruta desde tu ubicación
- 🗑️ **Limpiar Ruta**: Elimina la ruta actual
- 📮 **Ver Dirección**: Muestra dirección del marcador

---

## ⚠️ Requisitos

- ✅ Navegador moderno (Chrome, Firefox, Safari, Edge)
- ✅ Conexión a Internet
- ✅ Permisos de geolocalización activados
- ✅ Clave API de Google Maps válida

---

## 🐛 Troubleshooting

### **Problema: "Error cargando archivos"**
- Verifica que `puntos.json` e `info.txt` estén en la carpeta `/data`
- Comprueba el formato JSON

### **Problema: "No se puede obtener la ubicación"**
- Activa GPS en tu dispositivo
- Permite permisos de ubicación en el navegador

### **Problema: "Clave API inválida"**
- Verifica la clave en Google Cloud Console
- Asegúrate de habilitar Google Maps API
- Revisa restricciones de dominio

---

## 📚 Referencias

- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)
- [Places API Documentation](https://developers.google.com/maps/documentation/places/web-service)
- [Directions API](https://developers.google.com/maps/documentation/directions)
- [Geocoding API](https://developers.google.com/maps/documentation/geocoding)

---

## 👨‍💻 Autor

Proyecto desarrollado para **SENA - Comercio y Turismo**

---

## 📝 Licencia

Este proyecto es libre de usar y modificar para fines educativos.

---

**¡Dale vida a tus mapas con Google Maps API! 🗺️✨**
