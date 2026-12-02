import { useEffect, useState } from "react";
import { buscarArtigos } from "../services/articlesService";

export function useArtigos(tags = []) {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const tagsKey = JSON.stringify(tags);

    useEffect(() => {
        const controller = new AbortController();

        async function carregarArtigos() {
            setLoading(true);
            setError(null);

            try {
                const resultado = await buscarArtigos(
                    JSON.parse(tagsKey),
                    controller.signal
                );

                setArticles(resultado);
            } catch (error) {
                if (error.name !== "AbortError") {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        carregarArtigos();

        return () => controller.abort();
    }, [tagsKey]);

    return { articles, loading, error };
}
