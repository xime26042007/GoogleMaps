// EJEMPLOS AVANZADOS PARA EXTENDER TU PROYECTO
// Copia este código en tu archivo mapa.js según necesites

// ============================================
// 1. CARGAR MÚLTIPLES PUNTOS DESDE JSON
// ============================================

async function cargarMultiplesPuntos() {
    try {
        const response = await fetch('data/puntos.json');
        const data = await response.json();
        
        // Crear marcador principal
        crearMarcador(
            { lat: data.lat, lng: data.lng },
            data.nombre,
            data.mensaje,
            'https://img.icons8.com/color/48/000000/kawaii-cupcake.png'
        );
        
        // Crear marcadores adicionales
        if (data.puntos_adicionales) {
            data.puntos_adicionales.forEach(punto => {
                crearMarcador(
                    { lat: punto.lat, lng: punto.lng },
                    punto.nombre,
                    punto.descripcion,
                    'https://img.icons8.com/color/48/000000/marker.png'
                );
            });
        }
    } catch (e) {
        console.error("Error cargando múltiples puntos", e);
    }
}

// ============================================
// 2. BUSCAR LUGARES POR CATEGORÍA
// ============================================

function buscarLugaresPorTipo(tipo) {
    // tipo puede ser: 'restaurant', 'hospital', 'bank', etc.
    
    const service = new google.maps.places.PlacesService(map);
    const request = {
        location: marker.getPosition(),
        radius: 1000, // 1km
        type: tipo
    };
    
    service.nearbySearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
            results.forEach(place => {
                crearMarcador(
                    place.geometry.location,
                    place.name,
                    place.vicinity,
                    'https://img.icons8.com/color/48/000000/nearby.png'
                );
            });
            alert(`✅ Se encontraron ${results.length} lugares`);
        }
    });
}

// ============================================
// 3. DIBUJAR CÍRCULO DE RADIO DESDE PUNTO
// ============================================

let circleRadius = null;

function dibujarCirculo(radio = 1000) {
    // radio en metros
    if (circleRadius) {
        circleRadius.setMap(null);
    }
    
    circleRadius = new google.maps.Circle({
        strokeColor: '#f06292',
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: '#f06292',
        fillOpacity: 0.35,
        map: map,
        center: marker.getPosition(),
        radius: radio
    });
    
    alert(`Círculo de ${radio}m dibujado`);
}

// ============================================
// 4. MEDIR ÁREA ENTRE MÚLTIPLES PUNTOS
// ============================================

function calcularAreaEntrePuntos(punto1, punto2, punto3) {
    const area = google.maps.geometry.spherical.computeArea([
        new google.maps.LatLng(punto1.lat, punto1.lng),
        new google.maps.LatLng(punto2.lat, punto2.lng),
        new google.maps.LatLng(punto3.lat, punto3.lng)
    ]);
    
    const areaKm2 = (area / 1000000).toFixed(4);
    alert(`Área calculada: ${areaKm2} km²`);
    return areaKm2;
}

// ============================================
// 5. GUARDAR Y CARGAR UBICACIONES FAVORITAS
// ============================================

function guardarFavorito(nombre, lat, lng) {
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    favoritos.push({ nombre, lat, lng });
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    alert(`✅ "${nombre}" guardado como favorito`);
}

function cargarFavoritos() {
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    return favoritos;
}

function irAFavorito(nombre) {
    let favoritos = cargarFavoritos();
    let fav = favoritos.find(f => f.nombre === nombre);
    
    if (fav) {
        const posicion = { lat: fav.lat, lng: fav.lng };
        map.setCenter(posicion);
        map.setZoom(17);
        crearMarcador(posicion, fav.nombre, 'Ubicación favorita');
    } else {
        alert('❌ Favorito no encontrado');
    }
}

// ============================================
// 6. OBTENER INFORMACIÓN DETALLADA DEL LUGAR
// ============================================

function obtenerDetallesLugar(placeId) {
    const service = new google.maps.places.PlacesService(map);
    
    const request = {
        placeId: placeId,
        fields: ['name', 'rating', 'address_component', 'website', 'formatted_phone_number']
    };
    
    service.getDetails(request, (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
            let info = `<div>
                <b>${place.name}</b><br>
                ⭐ Rating: ${place.rating || 'N/A'}<br>
                📞 ${place.formatted_phone_number || 'No disponible'}<br>
                🌐 ${place.website || 'Sin sitio web'}<br>
            </div>`;
            
            infoWindow.setContent(info);
        }
    });
}

// ============================================
// 7. MODO OSCURO PARA EL MAPA
// ============================================

const estilosOscuros = [
    {
        elementType: "geometry",
        stylers: [{ color: "#242f3e" }]
    },
    {
        elementType: "labels.text.stroke",
        stylers: [{ color: "#242f3e" }]
    },
    {
        elementType: "labels.text.fill",
        stylers: [{ color: "#746855" }]
    }
];

const estilosClaro = [];  // Null = estilo predeterminado

function toggleModoOscuro() {
    const mapTypeId = map.getMapTypeId();
    
    if (map.styles === null || map.styles.length === 0) {
        map.setOptions({ styles: estilosOscuros });
        alert('🌙 Modo oscuro activado');
    } else {
        map.setOptions({ styles: estilosClaro });
        alert('☀️ Modo claro activado');
    }
}

// ============================================
// 8. MOSTRAR PANEL LATERAL CON INFORMACIÓN
// ============================================

function mostrarPanelInformacion(lugar) {
    const panel = document.getElementById('infoPanel');
    if (!panel) {
        const div = document.createElement('div');
        div.id = 'infoPanel';
        div.style.cssText = `
            position: absolute;
            right: 10px;
            top: 10px;
            width: 300px;
            background: white;
            padding: 15px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 10;
        `;
        document.body.appendChild(div);
    }
    
    panel.innerHTML = `
        <h3>${lugar.nombre}</h3>
        <p>${lugar.descripcion}</p>
        <p><strong>Latitud:</strong> ${lugar.lat}</p>
        <p><strong>Longitud:</strong> ${lugar.lng}</p>
        <button onclick="document.getElementById('infoPanel').style.display='none'">Cerrar</button>
    `;
    panel.style.display = 'block';
}

// ============================================
// 9. EXPORTAR RUTA A ARCHIVO
// ============================================

function exportarRuta() {
    const directions = directionsRenderer.getDirections();
    
    if (!directions || !directions.routes.length) {
        alert('❌ No hay ruta para exportar');
        return;
    }
    
    const ruta = directions.routes[0];
    const datos = {
        origen: directions.request.origin,
        destino: directions.request.destination,
        distancia: ruta.legs[0].distance.text,
        tiempo: ruta.legs[0].duration.text,
        pasos: ruta.legs[0].steps.map(paso => paso.instructions)
    };
    
    const json = JSON.stringify(datos, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ruta.json';
    a.click();
    
    alert('✅ Ruta exportada a ruta.json');
}

// ============================================
// 10. SEGUIMIENTO EN TIEMPO REAL (SIMULADO)
// ============================================

let posicionSeguimiento = null;
let intervaloSeguimiento = null;

function iniciarSeguimiento() {
    if (navigator.geolocation) {
        intervaloSeguimiento = setInterval(() => {
            navigator.geolocation.getCurrentPosition(p => {
                const nuevaPosicion = {
                    lat: p.coords.latitude,
                    lng: p.coords.longitude
                };
                
                if (posicionSeguimiento) {
                    posicionSeguimiento.setPosition(nuevaPosicion);
                } else {
                    posicionSeguimiento = crearMarcador(
                        nuevaPosicion,
                        'Mi Ubicación',
                        'Seguimiento en vivo',
                        'https://img.icons8.com/color/48/000000/gps.png'
                    );
                }
                
                map.setCenter(nuevaPosicion);
            });
        }, 5000);  // Actualizar cada 5 segundos
        
        alert('✅ Seguimiento iniciado');
    }
}

function detenerSeguimiento() {
    clearInterval(intervaloSeguimiento);
    if (posicionSeguimiento) {
        posicionSeguimiento.setMap(null);
    }
    alert('⛔ Seguimiento detenido');
}

// ============================================
// CÓMO USAR ESTOS EJEMPLOS
// ============================================
/*
1. Buscar múltiples puntos:
   cargarMultiplesPuntos();

2. Buscar restaurantes cercanos:
   buscarLugaresPorTipo('restaurant');

3. Dibujar círculo:
   dibujarCirculo(2000);  // 2km

4. Guardar ubicación favorita:
   guardarFavorito('Mi Casa', 4.6097, -74.0817);
   
5. Ir a un favorito:
   irAFavorito('Mi Casa');

6. Modo oscuro:
   toggleModoOscuro();

7. Exportar ruta:
   exportarRuta();

8. Iniciar seguimiento:
   iniciarSeguimiento();
   detenerSeguimiento();
*/
