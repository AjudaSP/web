import { useEffect, useMemo, useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { temCoordenadas } from "../models/estabelecimento";

// Corrige os ícones padrão do Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow
});

const originIcon = L.divIcon({
    className: "",
    html: '<div style="width:18px;height:18px;border-radius:50%;background:#dc2626;border:3px solid #fff;box-shadow:0 0 4px rgba(0,0,0,.6)"></div>',
    iconSize: [18, 18],
    iconAnchor: [9, 9]
});

// Enquadra todos os pontos ao carregar
function FitBounds({ points }) {
    const map = useMap();
    useEffect(() => {
        if (!points.length) return;
        if (points.length === 1) {
            map.setView(points[0], 14);
            return;
        }
        map.fitBounds(points, { padding: [40, 40] });
    }, [map, points]);
    return null;
}

// Move o mapa até o estabelecimento selecionado
function FlyTo({ target }) {
    const map = useMap();
    useEffect(() => {
        if (target) map.flyTo(target, 16, { duration: 0.8 });
    }, [map, target]);
    return null;
}

function EstabelecimentoMarker({ estabelecimento: e, selected, onSelect }) {
    const ref = useRef(null);

    useEffect(() => {
        if (selected) ref.current?.openPopup();
    }, [selected]);

    return (
        <Marker
            ref={ref}
            position={[e.latitude, e.longitude]}
            eventHandlers={{ click: () => onSelect(e.id) }}
        >
            <Popup>
                <strong>{e.nome}</strong>
                <br />
                {[e.endereco, e.numero].filter(Boolean).join(", ")}
            </Popup>
        </Marker>
    );
}

export default function ResultsMap({ estabelecimentos, origem, selectedId, onSelect }) {
    const comCoords = useMemo(() => estabelecimentos.filter(temCoordenadas), [estabelecimentos]);

    const points = useMemo(() => {
        const pts = comCoords.map((e) => [e.latitude, e.longitude]);
        if (origem) pts.push([origem.latitude, origem.longitude]);
        return pts;
    }, [comCoords, origem]);

    const selected = comCoords.find((e) => e.id === selectedId);
    const target = useMemo(
        () => (selected ? [selected.latitude, selected.longitude] : null),
        [selected]
    );

    // centro inicial (centro do Brasil) caso não haja pontos
    const center = points[0] ?? [-14.235, -51.925];

    return (
        <div className="relative z-0 w-[90%] max-w-[1200px] h-[350px] md:h-[500px] rounded-3xl overflow-hidden shadow-md shadow-gray-500">
            <MapContainer center={center} zoom={points.length ? 12 : 4} scrollWheelZoom className="w-full h-full">
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <FitBounds points={points} />
                <FlyTo target={target} />

                {origem && (
                    <Marker position={[origem.latitude, origem.longitude]} icon={originIcon}>
                        <Popup>Sua localização</Popup>
                    </Marker>
                )}

                {comCoords.map((e) => (
                    <EstabelecimentoMarker
                        key={e.id}
                        estabelecimento={e}
                        selected={e.id === selectedId}
                        onSelect={onSelect}
                    />
                ))}
            </MapContainer>
        </div>
    );
}
