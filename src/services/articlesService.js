import { apiRequest } from "./api";

export async function buscarArtigos(tags = [], signal) {
    const params = {};

    if (tags.length > 0) {
        params.tags = tags;
    }

    return apiRequest("/artigos/tag", {
        params,
        signal
    });
}

export async function buscarArtigo(id, signal) {
    return apiRequest("/artigos/artigo", {
        params: { id },
        signal
    });
}
