import { hasValidCoords, parseCoord } from "../utils/location";

/**
 * Monta o corpo da requisição POST /forms/buscar.
 */
export function buildRequestBody({
    whoNeedsHelp, helpType, locationType, searchArea, filters, locationData, extraCities
}) {
    const hasCoords = hasValidCoords(locationData.lat, locationData.lng);
    const uf = locationData.uf;

    // usa a UF já informada para cada cidade extra
    const cidadesInteresse = searchArea === "outras_cidades"
        ? extraCities
            .split(/[,;\n]/)
            .map((c) => c.trim())
            .filter(Boolean)
            .map((cidade) => [cidade, uf])
        : [];

    return {
        quem_precisa_de_ajuda: whoNeedsHelp || null,
        tipo_ajuda: helpType,

        tipo_localizacao_usuario: locationType,
        cep: locationData.cep.replace(/\D/g, "") || null,
        logradouro: locationData.logradouro.trim() || null,
        numero: locationData.numero.trim() || null,
        bairro: locationData.bairro.trim() || null,
        cidade: locationData.cidade.trim() || null,
        estado: uf || null,
        latitude: hasCoords ? parseCoord(locationData.lat) : null,
        longitude: hasCoords ? parseCoord(locationData.lng) : null,

        abrangencia_busca: searchArea,
        cidades_interesse: cidadesInteresse,

        filtros: filters
    };
}
