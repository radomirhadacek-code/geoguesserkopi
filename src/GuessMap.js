import { MapContainer, TileLayer, useMapEvents, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useState } from 'react';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Vytvoření červené ikony pomocí CSS filtru hue-rotate nad výchozím markerem
const redIcon = new L.Icon.Default({
    className: 'red-marker-icon'
});

// Vložení CSS stylu pro zbarvení markeru do červena
const style = document.createElement('style');
style.innerHTML = `.red-marker-icon { filter: hue-rotate(140deg); }`;
document.head.appendChild(style);

function ClickLogger({ onPlaceMarker }) {
    useMapEvents({
        click(e) {
            onPlaceMarker(e.latlng);
        }
    });
    return null;
}

export default function GuessMap() {
    const [marker, setMarker] = useState(null);
    // Stav pro uložení reálné pozice cíle
    const [resultMarker, setResultMarker] = useState(null);

    async function sendGuess(marker) {
        if (!marker) {
            console.error("Marker neexistuje!");
            return;
        }

        const lat = marker.lat;
        const lng = marker.lng;

        await fetch('http://localhost:8080/guess', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                guess: `${lat},${lng}`
            })
        })
            .then(res => res.json())
            .then(data => {
                // OPRAVENO: data.lat a data.lon odpovídají getterům getLat() a getLon() z tvého GuessPayload
                setResultMarker({ lat: data.lat, lng: data.lon });

                // Vypsání hlášky do alertu
                alert(`Vzdálenost od cíle: ${data.distance.toFixed(2)} km`);
            })
            .catch(err => console.error("Chyba při odesílání:", err));
    }

    return (
        <div className="guess-map-widget">
            <MapContainer center={[0, 0]} zoom={2} className="leaflet-map-el">
                <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
                <ClickLogger onPlaceMarker={setMarker} />

                {/* Tvůj původní vybraný špendlík (modrý) */}
                {marker && <Marker position={marker} />}

                {/* Červený špendlík na reálné pozici cíle */}
                {resultMarker && <Marker position={resultMarker} icon={redIcon} />}
            </MapContainer>

            {marker && (
                <>
                    <p className="coord-display">
                        Lat: {marker.lat.toFixed(6)}, Lng: {marker.lng.toFixed(6)}
                    </p>
                    <button className="btn-submit-guess" onClick={() => sendGuess(marker)}>
                        Guess
                    </button>
                    <button className="btn-reset-game" onClick={() => window.location.reload()}>
                        New guess
                    </button>
                </>
            )}
        </div>
    );
}