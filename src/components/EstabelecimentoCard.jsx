import { temCoordenadas } from "../models/estabelecimento";

function corDoCard(index) {
    const mobileVerde = index % 2 === 0;
    const row = Math.floor(index / 2);
    const col = index % 2;
    const desktopVerde = (row + col) % 2 === 0;

    return [
        mobileVerde ? "bg-lightgreen" : "bg-lightblue",
        desktopVerde ? "md:bg-lightgreen" : "md:bg-lightblue"
    ].join(" ");
}

function Badge({ children, destaque = false }) {
    return (
        <span className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm shadow-gray-500
            ${destaque ? "bg-darkblue text-white" : "bg-white"}`}>
            {children}
        </span>
    );
}

function montarRotaUrl(e, origem, origemTexto) {
    const destino = `${e.latitude},${e.longitude}`;
    const params = new URLSearchParams({ api: "1", destination: destino });

    if (origem) {
        params.set("origin", `${origem.latitude},${origem.longitude}`);
    } else if (origemTexto) {
        params.set("origin", origemTexto);
    }
    // sem origem nenhuma: o Google usa a localização atual do aparelho

    return `https://www.google.com/maps/dir/?${params.toString()}`;
}


export default function EstabelecimentoCard({ estabelecimento: e, index, selected, onShowOnMap, origem, origemTexto }) {
    const logradouro = [e.endereco, e.numero].filter(Boolean).join(", ");
    const servicos = Object.entries(e.servicos).filter(([, ativo]) => ativo).map(([nome]) => nome);
    const comMapa = temCoordenadas(e);

    const rotaUrl = comMapa ? montarRotaUrl(e, origem, origemTexto) : null;

    return (
        <article
            className={`flex flex-col gap-4 rounded-3xl p-6 shadow-md shadow-gray-500 text-left transition-all
                ${corDoCard(index)} ${selected ? "ring-4 ring-darkblue" : ""}`}
        >
            <h3 className="text-lg font-bold">{e.nome}</h3>

            <div className="flex flex-col gap-1 text-sm">
                {logradouro && <p>{logradouro}{e.bairro && ` — ${e.bairro}`}</p>}
                {!logradouro && e.bairro && <p>{e.bairro}</p>}
                {e.cep && <p>CEP: {e.cep}</p>}
                {e.telefone && (
                    <p>
                        Telefone:{" "}
                        <a className="font-semibold underline" href={`tel:${e.telefone.replace(/[^\d+]/g, "")}`}>
                            {e.telefone}
                        </a>
                    </p>
                )}
                {e.turno && <p>Horário: {e.turno}</p>}
            </div>

            <div className="flex flex-wrap gap-2">
                {e.atendeSus && <Badge destaque>Atendimento SUS</Badge>}
                {servicos.map((s) => <Badge key={s}>{s}</Badge>)}
            </div>

            <div className="flex flex-wrap gap-3 mt-auto">
                {comMapa && (
                    <button
                        type="button"
                        onClick={() => onShowOnMap(e.id)}
                        className="rounded-xl px-4 py-2 bg-darkblue text-white text-sm shadow-sm shadow-gray-500 cursor-pointer hover:scale-105 transition-all"
                    >
                        Ver no mapa
                    </button>
                )}
                {rotaUrl && (
                    <a
                        href={rotaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl px-4 py-2 bg-white text-sm shadow-sm shadow-gray-500 hover:scale-105 transition-all"
                    >
                        Como chegar
                    </a>
                )}
            </div>
        </article>
    );
}
