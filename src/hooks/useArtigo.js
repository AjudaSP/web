import { useEffect, useState } from "react";
import { buscarArtigo } from "../services/articlesService";

export function useArtigo(id) {
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function carregarArtigo() {
            setLoading(true);
            setError(null);
            setArticle(null);

            try {
                const resultado = await buscarArtigo(
                    id,
                    controller.signal
                );

                setArticle(resultado);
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

        if (id) {
            carregarArtigo();
        } else {
            setArticle(null);
            setLoading(false);
        }

        return () => controller.abort();
    }, [id]);

    return { article, loading, error };
}
