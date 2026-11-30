export const UFS = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
    "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"
];

export const emptyLocation = {
    lat: "", lng: "",
    cep: "", logradouro: "", numero: "", bairro: "", cidade: "", uf: ""
};

export const parseCoord = (v) => {
    if (v === "" || v === null || v === undefined) return NaN;
    return Number(String(v).replace(",", "."));
};

export function hasValidCoords(lat, lng) {
    const la = parseCoord(lat);
    const ln = parseCoord(lng);
    return Number.isFinite(la) && Number.isFinite(ln) && la >= -90 && la <= 90 && ln >= -180 && ln <= 180;
}

export function maskCep(value) {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

export function isLocationValid(type, d) {
    const filled = (v) => v.trim() !== "";
    switch (type) {
        case "localizacao_atual": return hasValidCoords(d.lat, d.lng) && filled(d.cidade) && filled(d.uf);
        case "cep": return d.cep.replace(/\D/g, "").length === 8 && filled(d.cidade) && filled(d.uf);
        case "endereco": return [d.logradouro, d.numero, d.bairro, d.cidade, d.uf].every(filled);
        case "cidade": return filled(d.cidade) && filled(d.uf);
        default: return false;
    }
}
