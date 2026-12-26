function distanciaEmMetros(lat1, lon1, lat2, lon2) {
    const R = 6371000; // raio médio da Terra em metros
    const rad = (g) => (g * Math.PI) / 180;

    const dLat = rad(lat2 - lat1);
    const dLon = rad(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;

    return 2 * R * Math.asin(Math.sqrt(a));
    }

    const centro = { lat: -23.0336191, lon: -50.0823099 };
    const raio = 150;


function estaNoRaio(lat, lon) {
    return distanciaEmMetros(centro.lat, centro.lon, lat, lon) <= raio;
    }


navigator.geolocation.getCurrentPosition(
(pos) => {
    const { latitude, longitude, accuracy } = pos.coords;

    const informations = { latitude, longitude, accuracy };
    const verificar_localizacao = estaNoRaio(latitude, longitude)

    const p = document.createElement('p');
    p.textContent = JSON.stringify(informations, null, 2) + verificar_localizacao;

    document.body.appendChild(p);

    return
},
(erro) => console.error(erro.message),
{ enableHighAccuracy: true, timeout: 10000 }
);