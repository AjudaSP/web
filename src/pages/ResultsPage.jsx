import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { ROUTES } from "../config";
import { useResultados } from "../hooks/useResultados";
import ResultsMap from "../components/ResultsMap";
import EstabelecimentoCard from "../components/EstabelecimentoCard";

export default function ResultsPage() {
    const navigate = useNavigate();
    const resultados = useResultados();
    const [selectedId, setSelectedId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const mapRef = useRef(null);
    const listRef = useRef(null);

    // Acesso direto à URL sem ter feito uma busca
    if (!resultados) return <Navigate to={ROUTES.busca} replace />;

    const { estabelecimentos, resumo } = resultados;
    const local = [resumo?.cidade, resumo?.uf].filter(Boolean).join(" / ");

    // Paginação
    const RESULTS_PER_PAGE = 20;
    const totalPages = Math.ceil(
        estabelecimentos.length / RESULTS_PER_PAGE
    );
    const startIndex = (currentPage - 1) * RESULTS_PER_PAGE;

    const currentResults = estabelecimentos.slice(
        startIndex,
        startIndex + RESULTS_PER_PAGE
    );

    function showOnMap(id) {
        setSelectedId(id);
        mapRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function changePage(page) {
        setCurrentPage(page);
        listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    return (
        <div className="w-full py-[50px] flex flex-col gap-10 justify-center items-center">

            <header className="flex flex-col gap-2 items-center text-center w-[90%] max-w-[900px]">
                <h1 className="text-2xl font-bold">Estabelecimentos encontrados</h1>
                <p className="text-sm">
                    {estabelecimentos.length} resultado(s){local && ` para ${local}`}
                </p>
                <button
                    type="button"
                    onClick={() => navigate(ROUTES.busca)}
                    className="mt-2 rounded-xl px-6 py-3 bg-darkblue text-white shadow-sm shadow-gray-500 cursor-pointer hover:scale-105 transition-all"
                >
                    Nova busca
                </button>
            </header>

            {resumo?.tipoAjuda === "emergencial" && (
                <div className="w-[90%] max-w-[700px] bg-red-300 rounded-3xl p-6 border-2 border-red-500 text-center">
                    <p>Em caso de emergência médica, <span className="font-bold">ligue imediatamente para o SAMU: 192.</span></p>
                </div>
            )}

            {estabelecimentos.length === 0 ? (
                <p className="w-[90%] max-w-[700px] text-center bg-lightgreen rounded-3xl p-8 shadow-md shadow-gray-500">
                    Nenhum estabelecimento encontrado com esses critérios. Tente remover filtros ou incluir outras cidades.
                </p>
            ) : (
                <>
                    <div ref={mapRef} className="w-full flex justify-center scroll-mt-4">
                        <ResultsMap
                            estabelecimentos={estabelecimentos}
                            origem={resumo?.origem ?? null}
                            selectedId={selectedId}
                            onSelect={setSelectedId}
                        />
                    </div>

                    <section ref={listRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 w-[90%] max-w-[1200px] scroll-mt-4">
                        {currentResults.map((e, i) => (
                            <EstabelecimentoCard
                                key={e.id}
                                estabelecimento={e}
                                index={startIndex + i}
                                selected={e.id === selectedId}
                                onShowOnMap={showOnMap}
                                origem={resumo?.origem ?? null}
                                origemTexto={resumo?.origemTexto ?? null}
                            />
                        ))}
                    </section>

                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-5">

                            <button
                                onClick={() => changePage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="px-4 py-2 rounded-lg bg-lightblue disabled:opacity-40 enabled:cursor-pointer disabled:cursor-default"
                            >
                                Anterior
                            </button>

                            <span>
                                Página {currentPage} de {totalPages}
                            </span>

                            <button
                                onClick={() => changePage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="px-4 py-2 rounded-lg bg-lightblue disabled:opacity-40 enabled:cursor-pointer disabled:cursor-default"
                            >
                                Próxima
                            </button>

                        </div>
                    )}
                </>
            )}
        </div>
    );
}
