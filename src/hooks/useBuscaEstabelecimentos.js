import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { ROUTES } from "../config";
import { buildRequestBody, buildOrigemTexto  } from "../models/formModel";
import { normalizeEstabelecimento } from "../models/estabelecimento";
import { buscarEstabelecimentos } from "../services/formsService";
import { saveResultados } from "../utils/storage";

export function useBuscaEstabelecimentos() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const abortRef = useRef(null);

    // cancela a requisição pendente se a página for desmontada
    useEffect(() => () => abortRef.current?.abort(), []);

    const buscar = useCallback(async (formState) => {
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;

        setLoading(true);
        setError("");

        try {
            const body = buildRequestBody(formState);
            const data = await buscarEstabelecimentos(body, { signal: controller.signal });
            const lista = Array.isArray(data) ? data : (data?.resultados ?? []);

            const payload = {
                estabelecimentos: lista.map(normalizeEstabelecimento),
                resumo: {
                    cidade: body.cidade,
                    uf: body.estado,
                    tipoAjuda: body.tipo_ajuda,
                    origem: body.latitude !== null && body.longitude !== null
                        ? { latitude: body.latitude, longitude: body.longitude }
                        : null,
                        origemTexto: buildOrigemTexto(formState.locationData)
                }
            };

            saveResultados(payload);
            navigate(ROUTES.resultados, { state: payload });
        } catch (e) {
            if (e.name === "AbortError") return;
            setError(e.message || "Erro inesperado ao buscar estabelecimentos.");
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    return { buscar, loading, error };
}
