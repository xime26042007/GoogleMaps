let map, infoWindow, casaPos, directionsService, directionsRenderer;
let miPosicion = null;
let vistaActual = 'roadmap';
let geocoder;
const marcadores = []; // Para almacenar múltiples marcadores
let ubicaciones = []; // Array con todos los datos de ubicaciones
let markerCluster = []; // Para agrupar marcadores
let filtroActual = 'todos'; // Para filtrar por categoría

// Iconos personalizados para cada categoría (URLs de ejemplo)
const iconosPorCategoria = {
    cultural: 'https://img.icons8.com/color/48/000000/museum.png',
    parque: 'https://img.icons8.com/color/48/000000/park.png',
    comercio: 'https://img.icons8.com/color/48/000000/shopping-cart.png',
    educacion: 'https://img.icons8.com/color/48/000000/books.png',
    gastronomia: 'https://img.icons8.com/color/48/000000/restaurant.png',
    religioso: 'https://img.icons8.com/color/48/000000/church.png',
    museo: 'https://img.icons8.com/color/48/000000/treasure.png',
    recreacion: 'https://img.icons8.com/color/48/000000/bike.png'
};

async function initMap() {
    try {
        // Cargar múltiples ubicaciones
        const response = await fetch('data/ubicaciones.json');
        ubicaciones = await response.json();
        
        casaPos = { lat: 4.6097, lng: -74.0817 };

        // Inicializar servicios
        directionsService = new google.maps.DirectionsService();
        directionsRenderer = new google.maps.DirectionsRenderer({ suppressMarkers: true });
        geocoder = new google.maps.Geocoder();

        // Crear el mapa
        map = new google.maps.Map(document.getElementById("map"), {
            center: casaPos,
            zoom: 13,
            mapTypeId: vistaActual
        });

        directionsRenderer.setMap(map);
        infoWindow = new google.maps.InfoWindow();
        
        // Cargar marcadores
        cargarMarcadores();
        
        // Configurar búsqueda
        const input = document.getElementById("pac-input");
        const autocomplete = new google.maps.places.Autocomplete(input);
        autocomplete.bindTo("bounds", map);

        autocomplete.addListener("place_changed", () => {
            const place = autocomplete.getPlace();
            if (!place.geometry) return;
            map.setCenter(place.geometry.location);
            map.setZoom(17);
        });

    } catch (e) {
        console.error("Error cargando archivos", e);
        alert("Error al cargar los datos. Verifica consola.");
    }
}

// Cargar todos los marcadores desde el JSON
function cargarMarcadores() {
    // Limpiar marcadores anteriores
    marcadores.forEach(m => m.setMap(null));
    marcadores.length = 0;
    
    ubicaciones.forEach(ubicacion => {
        crearMarcador(ubicacion);
    });
    
    console.log(`✅ Se cargaron ${marcadores.length} marcadores`);
}

// Crear un marcador con todos sus datos
function crearMarcador(ubicacion) {
    const posicion = { lat: ubicacion.lat, lng: ubicacion.lng };
    const icono = iconosPorCategoria[ubicacion.categoria] || 'https://img.icons8.com/color/48/000000/marker.png';
    
    const marker = new google.maps.Marker({
        position: posicion,
        map: map,
        icon: icono,
        title: ubicacion.nombre,
        animation: google.maps.Animation.DROP
    });
    
    // Agregar listeners al marcador
    marker.addListener("click", () => {
        mostrarInfoUbicacion(marker, ubicacion);
    });
    
    marcadores.push(marker);
}

// Mostrar información detallada en ventana emergente
function mostrarInfoUbicacion(marker, ubicacion) {
    const contenido = `
        <div style="width: 350px; max-width: 100%; font-family: 'Segoe UI', sans-serif; color: #d63384;">
            <!-- Imagen -->
            <img src="${ubicacion.imagen}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 10px;" alt="${ubicacion.nombre}">
            
            <!-- Título -->
            <h3 style="margin: 10px 0; font-size: 16px; color: #d63384;">${ubicacion.icono} ${ubicacion.nombre}</h3>
            
            <!-- Categoría -->
            <p style="margin: 5px 0; font-size: 12px; background: #f8bbd0; padding: 5px; border-radius: 5px; display: inline-block;">
                ${ubicacion.categoria.toUpperCase()}
            </p>
            
            <!-- Descripción -->
            <p style="margin: 10px 0; font-size: 13px; color: #555; line-height: 1.5;">
                ${ubicacion.mensaje}
            </p>
            
            <!-- Coordenadas -->
            <p style="margin: 8px 0; font-size: 11px; color: #999;">
                📍 ${ubicacion.lat.toFixed(4)}, ${ubicacion.lng.toFixed(4)}
            </p>
            
            <!-- Botones de acción -->
            <div style="margin-top: 12px; display: flex; gap: 8px;">
                <button onclick="irAUbicacion(${ubicacion.lat}, ${ubicacion.lng})" 
                    style="flex:1; padding: 8px; background: #f06292; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">
                    🗺️ Ir aquí
                </button>
                <button onclick="trazarRutaA(${ubicacion.lat}, ${ubicacion.lng})" 
                    style="flex:1; padding: 8px; background: #d81b60; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">
                    🚗 Ruta
                </button>
            </div>
        </div>
    `;
    
    infoWindow.setContent(contenido);
    infoWindow.open(map, marker);
}

// FUNCIONALIDAD 1: Localizar usuario y mostrar distancia
function localizarme() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(p => {
            miPosicion = { lat: p.coords.latitude, lng: p.coords.longitude };
            map.setCenter(miPosicion);
            map.setZoom(15);
            
            // Mostrar mi ubicación
            const miMarcador = new google.maps.Marker({
                position: miPosicion,
                map: map,
                title: "Mi ubicación",
                icon: 'https://img.icons8.com/color/48/000000/gps.png',
                animation: google.maps.Animation.BOUNCE
            });
            
            // Calcular distancia a todos los marcadores
            let ubicacionesCercanas = [];
            ubicaciones.forEach(ub => {
                const distancia = google.maps.geometry.spherical.computeDistanceBetween(
                    new google.maps.LatLng(miPosicion.lat, miPosicion.lng),
                    new google.maps.LatLng(ub.lat, ub.lng)
                );
                ubicacionesCercanas.push({
                    nombre: ub.nombre,
                    distancia: (distancia / 1000).toFixed(2)
                });
            });
            
            // Ordenar por distancia
            ubicacionesCercanas.sort((a, b) => a.distancia - b.distancia);
            
            let listado = '<div style="max-height: 250px; overflow-y: auto; font-size: 12px;">';
            ubicacionesCercanas.slice(0, 5).forEach(ub => {
                listado += `<p><b>${ub.nombre}</b>: ${ub.distancia} km</p>`;
            });
            listado += '</div>';
            
            infoWindow.setContent(`
                <div style="color:#d63384; padding:10px; font-family:sans-serif; width: 250px;">
                    <b>📍 Tu ubicación actual</b><br>
                    <p style="font-size:11px; color:#999;">${miPosicion.lat.toFixed(4)}, ${miPosicion.lng.toFixed(4)}</p>
                    <b>Lugares más cercanos:</b>
                    ${listado}
                </div>`);
            infoWindow.open(map, miMarcador);
        }, () => {
            alert("❌ Error: Por favor, activa el GPS o permite los permisos en tu navegador.");
        });
    }
}

// FUNCIONALIDAD 2: Cambiar vista del mapa
function cambiarVista() {
    const vistas = ['roadmap', 'satellite', 'hybrid', 'terrain'];
    const indiceActual = vistas.indexOf(vistaActual);
    vistaActual = vistas[(indiceActual + 1) % vistas.length];
    
    map.setMapTypeId(vistaActual);
    
    let nombreVista = vistaActual;
    if (vistaActual === 'roadmap') nombreVista = 'Mapa de Ruta';
    else if (vistaActual === 'satellite') nombreVista = 'Satélite';
    else if (vistaActual === 'hybrid') nombreVista = 'Híbrida';
    else if (vistaActual === 'terrain') nombreVista = 'Terreno';
    
    alert(`🗺️ Vista cambiada a: ${nombreVista}`);
}

// FUNCIONALIDAD 3: Trazar ruta a una ubicación específica
function trazarRutaA(lat, lng) {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(p => {
            const miLoc = { lat: p.coords.latitude, lng: p.coords.longitude };
            const destino = new google.maps.LatLng(lat, lng);

            directionsService.route({
                origin: miLoc,
                destination: destino,
                travelMode: google.maps.TravelMode.DRIVING
            }, (result, status) => {
                if (status === 'OK') {
                    directionsRenderer.setDirections(result);
                    const ruta = result.routes[0];
                    const distancia = (ruta.legs[0].distance.value / 1000).toFixed(2);
                    const tiempo = ruta.legs[0].duration.text;
                    alert(`✅ Ruta trazada!\n📏 Distancia: ${distancia} km\n⏱️ Tiempo: ${tiempo}`);
                } else {
                    alert("⚠️ No se pudo trazar la ruta: " + status);
                }
            });
        });
    }
}

// FUNCIONALIDAD 4: Ir a una ubicación específica
function irAUbicacion(lat, lng) {
    const posicion = new google.maps.LatLng(lat, lng);
    map.setCenter(posicion);
    map.setZoom(17);
    directionsRenderer.setDirections({routes: []});
}

// FUNCIONALIDAD 5: Limpiar la ruta trazada
function limpiarRuta() {
    directionsRenderer.setDirections({routes: []});
    alert("✅ Ruta limpiada correctamente");
}

// FUNCIONALIDAD 6: Filtrar marcadores por categoría
function filtrarPorCategoria(categoria) {
    marcadores.forEach(m => m.setMap(null));
    marcadores.length = 0;
    
    if (categoria === 'todos') {
        cargarMarcadores();
    } else {
        const ubicacionesFiltradas = ubicaciones.filter(u => u.categoria === categoria);
        ubicacionesFiltradas.forEach(u => crearMarcador(u));
    }
    
    filtroActual = categoria;
    alert(`Mostrando: ${categoria === 'todos' ? 'Todas las ubicaciones' : categoria.toUpperCase()}`);
}

// FUNCIONALIDAD 7: Ir a casa
function irACasa() {
    map.panTo(casaPos);
    map.setZoom(14);
    directionsRenderer.setDirections({routes: []});
    alert("🏠 Regresando al centro de Bogotá");
}