import { parseCoord } from "../utils/location";

// Geocodificação reversa (coordenadas -> cidade/UF) via OpenStreetMap Nominatim
export async function reverseGeocode(lat, lng) {
    const qs = new URLSearchParams({
        format: "jsonv2", addressdetails: "1", "accept-language": "pt-BR",
        lat: String(parseCoord(lat)), lon: String(parseCoord(lng))
    });
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?${qs}`);
    if (!res.ok) throw new Error("reverse geocode failed");
    const a = (await res.json()).address || {};
    const iso = a["ISO3166-2-lvl4"] || "";
    return {
        cidade: a.city || a.town || a.village || a.municipality || "",
        uf: iso.startsWith("BR-") ? iso.slice(3) : ""
    };
}

// Geocodificação (endereço -> coordenadas). Retorna null se não encontrar.
export async function geocodeAddress(d) {
    const street = [d.logradouro, d.numero].filter((s) => s.trim()).join(" ");
    const q = [street, d.bairro, d.cidade, d.uf, "Brasil"].filter((s) => s && s.trim()).join(", ");
    const qs = new URLSearchParams({ format: "jsonv2", limit: "1", countrycodes: "br", q });
    const res = await fetch(`https://nominatim.openstreetmap.org/search?${qs}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.length) return null;
    return { lat: Number(data[0].lat).toFixed(6), lng: Number(data[0].lon).toFixed(6) };
}

// Consulta o ViaCEP. Retorna null se o CEP não existir; lança erro se a consulta falhar.
export async function consultarCep(digits) {
    const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
    const json = await res.json();
    if (json.erro) return null;
    return {
        logradouro: json.logradouro || "",
        bairro: json.bairro || "",
        cidade: json.localidade || "",
        uf: json.uf || ""
    };
}
