# 🎯 INSTRUCCIONES DE EJECUCIÓN

## ✅ Requisitos Previos

1. **Navegador moderno** (Chrome, Firefox, Safari, Edge) ✅
2. **Conexión a Internet** ✅
3. **Clave API de Google Maps**
   - Ve a: https://console.cloud.google.com/
   - Crea un nuevo proyecto
   - Habilita: Google Maps JavaScript API, Places API, Geocoding API
   - Crea una clave API

## 🚀 Cómo Ejecutar

### **Opción 1: Desde tu computadora**
```bash
1. Abre la carpeta del proyecto
2. Haz doble clic en "index.html"
3. ¡El navegador abrirá la aplicación!
```

### **Opción 2: Con un servidor local (recomendado)**
```bash
# Si tienes Python instalado:
python -m http.server 8000

# Si tienes Node.js instalado:
npx http-server

# Luego abre: http://localhost:8000
```

## 🔧 Configuración

### **Paso 1: Obtener tu Clave API**
1. Visita [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto
3. Habilita las APIs:
   - Google Maps JavaScript API
   - Places API
   - Geocoding API
4. Crea una clave API (tipo navegador)

### **Paso 2: Actualizar la Clave en el HTML**
En `index.html`, línea con Maps API Script:
```html
<script src="https://maps.googleapis.com/maps/api/js?key=TU_CLAVE_AQUI&libraries=places,geometry&callback=initMap" async defer></script>
```

Reemplaza `TU_CLAVE_AQUI` con tu clave real.

### **Paso 3: Personalizar Datos**
Edita `data/puntos.json` y `data/info.txt` con tus propias coordenadas e información.

## 📱 Funcionalidades de la Aplicación

| Función | Descripción |
|---------|-------------|
| 🔍 Barra de búsqueda | Busca cualquier lugar en el mundo |
| 🏠 Ir a mi Casa | Vuelve al punto principal |
| 📍 ¿Dónde estoy? | Muestra tu ubicación actual + distancia |
| 🗺️ Cambiar Vista | Cicla entre 4 tipos de vista |
| 🚗 Trazar Ruta | Calcula ruta desde tu ubicación |
| 🗑️ Limpiar Ruta | Elimina la ruta actual |
| 📮 Ver Dirección | Muestra dirección completa |

## 🎨 Personalización

### **Cambiar Marcador**
En `js/mapa.js`, modifica la URL de la imagen:
```javascript
icon: 'https://tu-imagen-aqui.png'
```

### **Cambiar Colores**
En `css/estilos.css`, actualiza los colores:
```css
/* Rosa por defecto */
#f06292  /* Rosa principal */
#d63384  /* Morado */
```

### **Agregar Más Puntos**
En `data/puntos.json`, añade más objetos al array `puntos_adicionales`:
```json
{
  "lat": 4.6121,
  "lng": -74.0760,
  "nombre": "Mi Lugar",
  "descripcion": "Descripción aquí"
}
```

## 🧪 Testing

- ✅ Prueba la búsqueda de lugares
- ✅ Verifica los botones con GPS activado
- ✅ Cambia entre vistas del mapa
- ✅ Traza una ruta
- ✅ Consulta la dirección

## 📊 Datos Utilizados

### **Fuentes de Datos:**
- `data/puntos.json` - Coordenadas (JSON)
- `data/info.txt` - Información de texto

### **Ejemplo de Estructura:**
```json
{
  "lat": 4.6097,
  "lng": -74.0817,
  "nombre": "Ubicación Principal",
  "mensaje": "Información que se mostrará"
}
```

## 🔐 Permisos Necesarios

Tu navegador te pedirá:
1. ✅ Acceso a tu ubicación (Geolocalización)
2. ✅ Acceso a Google Maps

**¡Acepta estos permisos para usar toda la funcionalidad!**

## 🆘 Solución de Problemas

### Error: "No se pueden cargar los recursos"
→ Verifica que estén todos los archivos en la carpeta `/data`

### Error: "Clave API no válida"
→ Asegúrate de:
- Usar una clave válida de Google Cloud Console
- Habilitar las APIs correctas
- Aceptar restricciones de dominio

### Google Maps no carga
→ Comprueba:
- Que tienes conexión a Internet
- Que la clave API es correcta
- Que estás usando un navegador compatible

## 📈 Próximos Retos

### **Reto 1: Agregar Más Funcionalidades**
- [ ] Búsqueda de restaurantes cercanos
- [ ] Mostrar clima de la ubicación
- [ ] Guardar favoritos en localStorage

### **Reto 2: Mejorar la Interfaz**
- [ ] Tema oscuro/claro
- [ ] Animaciones más suaves
- [ ] Responsivo en móviles

### **Reto 3: Integración Avanzada**
- [ ] Conectar a una base de datos real
- [ ] Mostrar múltiples marcadores desde BD
- [ ] Sistema de login de usuarios

### **Reto 4: Características Especiales**
- [ ] Cálculo de área entre puntos
- [ ] Filtrado de lugares por categoría
- [ ] Exportar rutas en PDF

## 💡 Tips & Tricks

1. **Aprovecha el Geometry Library:**
   ```javascript
   google.maps.geometry.spherical.computeDistanceBetween()
   ```

2. **Usar Infowindow personalizado:**
   ```javascript
   infoWindow.setContent('<div>Contenido HTML...</div>')
   ```

3. **Eventos de marcador:**
   ```javascript
   marker.addListener('click', () => { ... })
   ```

4. **Almacenar datos localmente:**
   ```javascript
   localStorage.setItem('ubicacion', JSON.stringify(pos))
   ```

---

## 🎓 Aprendizaje

Este proyecto te enseña:
- ✅ Integración con APIs externas
- ✅ Geolocalización en navegadores
- ✅ Manipulación de datos JSON
- ✅ Promesas y Async/Await
- ✅ DOM y Eventos en JavaScript
- ✅ Diseño responsivo con CSS

---

## 📞 Soporte

Si encuentras problemas:
1. Abre la consola del navegador (F12)
2. Busca mensajes de error en la pestaña "Console"
3. Verifica la estructura de archivos
4. Consulta la [documentación oficial de Google Maps](https://developers.google.com/maps)

---

**¡Diviértete explorand el mundo con Google Maps! 🗺️✨**
