import { apiRequest } from "./api";

// POST /forms/buscar -> lista de estabelecimentos
export function buscarEstabelecimentos(body, { signal } = {}) {
    return apiRequest("/forms/buscar", { method: "POST", body, signal });
}
