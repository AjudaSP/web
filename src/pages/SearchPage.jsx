import { useState, useEffect } from "react";

export const questions = [
    {
        id: 1,
        question: "Quem precisa de ajuda?",
        options: [
            { id: 1, label: "Eu mesmo(a)" },
            { id: 2, label: "Alguém próximo de mim" },
            { id: 3, label: "Uma pessoa desconhecida" },
            { id: 4, label: "Prefiro não informar" }
        ]
    },
    {
        id: 2,
        question: "Que tipo de ajuda você procura?",
        options: [
            { id: 1, label: "Emergencial" },
            { id: 2, label: "Não emergencial" }
        ]
    },
    {
        id: 3,
        question: "Onde você precisa encontrar ajuda?",
        options: [
            { id: 1, label: "Usar minha localização atual" },
            { id: 2, label: "Informar CEP" },
            { id: 3, label: "Informar endereço" },
            { id: 4, label: "Informar cidade" }
        ]
    },
    {
        id: 4,
        question: "Onde você aceita encontrar estabelecimentos?",
        options: [
            { id: 1, label: "Somente na cidade informada" },
            { id: 2, label: "Também aceito estabelecimentos de outras cidades" }
        ]
    },
    {
        id: 5,
        question: "Deseja aplicar algum filtro à busca?",
        options: [
            { id: 1, label: "Atendimento 24 horas" },
            { id: 2, label: "Atendimento pelo SUS" },
            { id: 3, label: "Atendimento gratuito" },
            { id: 4, label: "Estabelecimentos próximos" },
            { id: 5, label: "Estabelecimento possui centro cirúrgico" },
            { id: 6, label: "Estabelecimento possui centro obstétrico" }
        ]
    }
];

/* ----------------------------------------------------------------- */
/* Constantes e funções auxiliares                                    */
/* ----------------------------------------------------------------- */

const UFS = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
    "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"
];

const NEARBY_FILTER_ID = 4;

const emptyLocation = {
    lat: "", lng: "",
    cep: "", logradouro: "", numero: "", bairro: "", cidade: "", uf: ""
};

const inputClass =
    "w-full rounded-xl p-3 bg-white shadow-sm shadow-gray-500 outline-none focus:ring-2 focus:ring-darkblue";

const parseCoord = (v) => {
    if (v === "" || v === null || v === undefined) return NaN;
    return Number(String(v).replace(",", "."));
};

function hasValidCoords(lat, lng) {
    const la = parseCoord(lat);
    const ln = parseCoord(lng);
    return Number.isFinite(la) && Number.isFinite(ln) && la >= -90 && la <= 90 && ln >= -180 && ln <= 180;
}

function maskCep(value) {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

// type = id da opção da pergunta 3
function isLocationValid(type, d) {
    const filled = (v) => v.trim() !== "";
    switch (type) {
        case 1: return hasValidCoords(d.lat, d.lng) && filled(d.cidade) && filled(d.uf);
        case 2: return d.cep.replace(/\D/g, "").length === 8 && filled(d.cidade) && filled(d.uf);
        case 3: return [d.logradouro, d.numero, d.bairro, d.cidade, d.uf].every(filled);
        case 4: return filled(d.cidade) && filled(d.uf);
        default: return false;
    }
}

// Geocodificação reversa (coordenadas -> cidade/UF) via OpenStreetMap Nominatim
async function reverseGeocode(lat, lng) {
    const qs = new URLSearchParams({
        format: "jsonv2", addressdetails: "1", "accept-language": "pt-BR",
        lat: String(parseCoord(lat)), lon: String(parseCoord(lng))
    });
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?${qs}`);
    if (!res.ok) throw new Error("reverse geocode failed");
    const a = (await res.json()).address || {};
    const iso = a["ISO3166-2-lvl4"] || ""; // descobrir UF
    return {
        cidade: a.city || a.town || a.village || a.municipality || "",
        uf: iso.startsWith("BR-") ? iso.slice(3) : ""
    };
}

// Geocodificação (endereço -> coordenadas). Retorna null se não encontrar.
async function geocodeAddress(d) {
    const street = [d.logradouro, d.numero].filter((s) => s.trim()).join(" ");
    const q = [street, d.bairro, d.cidade, d.uf, "Brasil"].filter((s) => s && s.trim()).join(", ");
    const qs = new URLSearchParams({ format: "jsonv2", limit: "1", countrycodes: "br", q });
    const res = await fetch(`https://nominatim.openstreetmap.org/search?${qs}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.length) return null;
    return { lat: Number(data[0].lat).toFixed(6), lng: Number(data[0].lon).toFixed(6) };
}

/* ----------------------------------------------------------------- */
/* Componentes                                                       */
/* ----------------------------------------------------------------- */

function EmergencyWarning({ emergency, whoNeedsHelp }) {
    if (!emergency) return null;

    return (
        <div className="flex flex-col gap-5 justify-center items-center
            w-[90%] max-w-[700px] bg-red-300 rounded-3xl overflow-hidden
            p-8 border-2 border-red-500 text-md text-center">

            <p className="font-bold text-lg">Atenção: situação de emergência</p>
            <p>Se você ou outra pessoa estiver em uma situação de emergência médica, <span className="font-bold">ligue imediatamente para o SAMU pelo número 192.</span></p>
            {whoNeedsHelp && <p>Se possível, informe também pessoas próximas.</p>}
            <p>Não espere a conclusão desta busca para procurar atendimento.</p>
        </div>
    );
}

function Field({ label, children, className = "" }) {
    return (
        <label className={`flex flex-col gap-1 text-sm text-left ${className}`}>
            <span className="font-semibold">{label}</span>
            {children}
        </label>
    );
}

function UfSelect({ value, onChange }) {
    return (
        <select className={inputClass} value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="">Selecione</option>
            {UFS.map((uf) => <option key={uf} value={uf}>{uf}</option>)}
        </select>
    );
}

function QuestionBox({
    condition, multiple, optional = false, question, options,
    selected, setSelected, disabledOptions = [], children
}) {
    if (!condition) return null;

    const isSelected = (id) => (multiple ? selected.includes(id) : selected === id);

    const handleClick = (id) => {
        if (multiple) {
            setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
        } else if (optional && selected === id) {
            setSelected(""); // pergunta opcional: clicar de novo desmarca
        } else {
            setSelected(id);
        }
    };

    return (
        <div className="flex flex-col gap-5 justify-center items-center
            w-[90%] max-w-[900px] bg-lightgreen rounded-3xl overflow-hidden
            p-8 shadow-md shadow-gray-500">

            <div className="flex flex-col gap-4 w-full justify-center items-center">

                <div className="text-lg font-bold text-center">
                    {question}
                    {optional && <span className="font-normal text-sm"> (opcional)</span>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-[80%]">
                    {options.map((opt) => {
                        const disabled = disabledOptions.includes(opt.id);
                        return (
                            <button
                                key={opt.id}
                                id={opt.id}
                                type="button"
                                disabled={disabled}
                                aria-pressed={isSelected(opt.id)}
                                onClick={() => handleClick(opt.id)}
                                className={`w-full rounded-xl shadow-sm shadow-gray-500 p-4 transition-all duration-400
                                    ${disabled
                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        : `cursor-pointer hover:bg-darkblue hover:text-white ${isSelected(opt.id) ? "bg-darkblue text-white" : "bg-lightblue"}`}
                                `}
                            >
                                {opt.label}
                            </button>
                        );
                    })}
                </div>

                {children && <div className="w-[80%] flex flex-col gap-4">{children}</div>}
            </div>
        </div>
    );
}

/* Formulário que aparece conforme a opção escolhida na pergunta 3 */
function LocationForm({ type, data, onChange, confirmed, onConfirm }) {
    const [status, setStatus] = useState({ state: "idle", message: "" });
    const [geoTried, setGeoTried] = useState(false);

    const valid = isLocationValid(type, data);
    const busy = status.state === "loading";

    function requestGeolocation() {
        if (!navigator.geolocation) {
            setGeoTried(true);
            setStatus({ state: "error", message: "Seu navegador não oferece localização. Escolha outra forma de informar o local." });
            return;
        }
        setStatus({ state: "loading", message: "Aguardando permissão de localização..." });

        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                const lat = pos.coords.latitude.toFixed(6);
                const lng = pos.coords.longitude.toFixed(6);
                setGeoTried(true);
                onChange({ lat, lng });
                setStatus({ state: "loading", message: "Identificando sua cidade..." });
                try {
                    const place = await reverseGeocode(lat, lng);
                    onChange(place);
                    setStatus({ state: "ok", message: "Localização obtida. Confira os dados e corrija se necessário." });
                } catch {
                    setStatus({ state: "error", message: "Não foi possível identificar a cidade. Preencha cidade e estado manualmente." });
                }
            },
            (err) => {
                setGeoTried(true);
                setStatus({
                    state: "error",
                    message: err.code === 1
                        ? "Permissão negada. Você pode digitar as coordenadas ou escolher outra forma de informar o local."
                        : "Não foi possível obter sua localização. Tente novamente ou escolha outra forma."
                });
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    }

    async function handleCep(value) {
        const masked = maskCep(value);
        onChange({ cep: masked });
        const digits = masked.replace(/\D/g, "");
        if (digits.length !== 8) {
            setStatus({ state: "idle", message: "" });
            return;
        }
        setStatus({ state: "loading", message: "Buscando CEP..." });
        try {
            const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
            const json = await res.json();
            if (json.erro) {
                setStatus({ state: "error", message: "CEP não encontrado. Confira o número ou preencha os dados manualmente." });
                return;
            }
            onChange({
                logradouro: json.logradouro || "",
                bairro: json.bairro || "",
                cidade: json.localidade || "",
                uf: json.uf || ""
            });
            setStatus({ state: "ok", message: "Endereço encontrado. Confira os dados e confirme." });
        } catch {
            setStatus({ state: "error", message: "Não foi possível consultar o CEP agora. Preencha os dados manualmente." });
        }
    }

    async function handleConfirm() {
        let extra = {};
        // CEP e endereço: tenta obter coordenadas para habilitar o filtro "próximos"
        if ((type === 2 || type === 3) && !hasValidCoords(data.lat, data.lng)) {
            setStatus({ state: "loading", message: "Localizando no mapa..." });
            try {
                const coords = await geocodeAddress(data);
                if (coords) extra = coords;
            } catch { /* segue sem coordenadas */ }
        }
        setStatus({ state: "idle", message: "" });
        onConfirm(extra);
    }

    const statusColor =
        status.state === "error" ? "text-red-700" : status.state === "ok" ? "text-green-800" : "text-gray-700";

    const cityFields = (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_120px] gap-4">
            <Field label="Cidade">
                <input className={inputClass} value={data.cidade} onChange={(e) => onChange({ cidade: e.target.value })} />
            </Field>
            <Field label="Estado">
                <UfSelect value={data.uf} onChange={(uf) => onChange({ uf })} />
            </Field>
        </div>
    );

    return (
        <div className="flex flex-col gap-4">

            {/* 1. Localização atual */}
            {type === 1 && (
                <>
                    <button
                        type="button"
                        onClick={requestGeolocation}
                        disabled={busy}
                        className="rounded-xl p-3 bg-darkblue text-white shadow-sm shadow-gray-500 cursor-pointer disabled:opacity-60"
                    >
                        {geoTried ? "Obter localização novamente" : "Permitir e obter minha localização"}
                    </button>

                    {(geoTried || data.lat !== "") && (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Field label="Latitude">
                                    <input className={inputClass} inputMode="decimal" value={data.lat}
                                        onChange={(e) => onChange({ lat: e.target.value })} />
                                </Field>
                                <Field label="Longitude">
                                    <input className={inputClass} inputMode="decimal" value={data.lng}
                                        onChange={(e) => onChange({ lng: e.target.value })} />
                                </Field>
                            </div>
                            {cityFields}
                            {data.lat !== "" && !hasValidCoords(data.lat, data.lng) && (
                                <p className="text-sm text-red-700">Coordenadas inválidas. Latitude vai de -90 a 90 e longitude de -180 a 180.</p>
                            )}
                        </>
                    )}
                </>
            )}

            {/* 2. CEP */}
            {type === 2 && (
                <>
                    <Field label="CEP">
                        <input className={inputClass} inputMode="numeric" placeholder="00000-000"
                            value={data.cep} onChange={(e) => handleCep(e.target.value)} />
                    </Field>

                    {data.cep.replace(/\D/g, "").length === 8 && (
                        <>
                            <Field label="Logradouro">
                                <input className={inputClass} value={data.logradouro}
                                    onChange={(e) => onChange({ logradouro: e.target.value })} />
                            </Field>
                            <Field label="Bairro">
                                <input className={inputClass} value={data.bairro}
                                    onChange={(e) => onChange({ bairro: e.target.value })} />
                            </Field>
                            {cityFields}
                        </>
                    )}
                </>
            )}

            {/* 3. Endereço */}
            {type === 3 && (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_120px] gap-4">
                        <Field label="Logradouro">
                            <input className={inputClass} value={data.logradouro}
                                onChange={(e) => onChange({ logradouro: e.target.value })} />
                        </Field>
                        <Field label="Número">
                            <input className={inputClass} value={data.numero}
                                onChange={(e) => onChange({ numero: e.target.value })} />
                        </Field>
                    </div>
                    <Field label="Bairro">
                        <input className={inputClass} value={data.bairro}
                            onChange={(e) => onChange({ bairro: e.target.value })} />
                    </Field>
                    {cityFields}
                </>
            )}

            {/* 4. Cidade */}
            {type === 4 && cityFields}

            {status.message && <p className={`text-sm ${statusColor}`} role="status">{status.message}</p>}

            <button
                type="button"
                onClick={handleConfirm}
                disabled={!valid || busy || confirmed}
                className="rounded-xl p-3 bg-darkblue text-white shadow-sm shadow-gray-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {confirmed ? "Localização confirmada ✓" : "Confirmar localização"}
            </button>
        </div>
    );
}

/* ---------------------------------------------------------------------- */
/* Página                                                                 */
/* ---------------------------------------------------------------------- */

export default function SearchPage({ onSearch = (payload) => console.log("Busca:", payload) }) {

    // respostas das perguntas
    const [whoNeedsHelp, setWhoNeedsHelp] = useState("");
    const [helpType, setHelpType] = useState("");
    const [locationType, setLocationType] = useState("");
    const [searchArea, setSearchArea] = useState("");
    const [filters, setFilters] = useState([]);

    // dados complementares
    const [locationData, setLocationData] = useState(emptyLocation);
    const [locationConfirmed, setLocationConfirmed] = useState(false);
    const [extraCities, setExtraCities] = useState("");

    // Trocar a forma de informar a localização reinicia os dados dessa etapa
    function handleLocationType(id) {
        if (id === locationType) return;
        setLocationType(id);
        setLocationData(emptyLocation);
        setLocationConfirmed(false);
    }

    // Qualquer edição invalida a confirmação anterior
    function updateLocation(patch) {
        setLocationData((prev) => {
            const next = { ...prev, ...patch };
            // CEP/endereço: se o endereço mudou, as coordenadas antigas deixam de valer
            const touchesAddress = Object.keys(patch).some((k) => k !== "lat" && k !== "lng");
            if (touchesAddress && (locationType === 2 || locationType === 3)) {
                next.lat = "";
                next.lng = "";
            }
            return next;
        });
        setLocationConfirmed(false);
    }

    function confirmLocation(extraPatch) {
        setLocationData((prev) => ({ ...prev, ...extraPatch }));
        setLocationConfirmed(true);
    }

    function handleSearchArea(id) {
        setSearchArea(id);
        if (id === 1) setExtraCities(""); // "somente na cidade": não há cidades extras
    }

    // "Estabelecimentos próximos" exige coordenadas válidas
    const hasCoords = locationConfirmed && hasValidCoords(locationData.lat, locationData.lng);

    useEffect(() => {
        if (!hasCoords) {
            setFilters((f) => (f.includes(NEARBY_FILTER_ID) ? f.filter((id) => id !== NEARBY_FILTER_ID) : f));
        }
    }, [hasCoords]);

    const showFilters = locationConfirmed && searchArea !== "";
    const canSearch = helpType !== "" && locationConfirmed && searchArea !== "";

    function handleSearch() {
        if (!canSearch) return;

        const cities = searchArea === 2
            ? extraCities.split(/[,;\n]/).map((c) => c.trim()).filter(Boolean)
            : [];

        onSearch({
            quemPrecisaDeAjuda: whoNeedsHelp === "" ? null : whoNeedsHelp,
            tipoAjuda: helpType === 1 ? "emergencial" : "nao_emergencial",
            localizacao: {
                tipo: locationType,
                latitude: hasCoords ? parseCoord(locationData.lat) : null,
                longitude: hasCoords ? parseCoord(locationData.lng) : null,
                cep: locationData.cep.replace(/\D/g, "") || null,
                logradouro: locationData.logradouro.trim() || null,
                numero: locationData.numero.trim() || null,
                bairro: locationData.bairro.trim() || null,
                cidade: locationData.cidade.trim(),
                uf: locationData.uf
            },
            areaBusca: searchArea === 1 ? "somente_cidade_informada" : "inclui_outras_cidades",
            cidadesDeInteresse: cities, // vazio => sistema pode considerar localidades próximas
            filtros: filters
        });
    }

    return (
        <div className='w-full py-[50px] flex flex-col gap-10 justify-center items-center'>

            {/* Etapa 1 — Sobre a necessidade */}
            <QuestionBox
                condition={true}
                multiple={false}
                optional={false}
                question={questions[0].question}
                options={questions[0].options}
                selected={whoNeedsHelp}
                setSelected={setWhoNeedsHelp}
            />

            {/* Pergunta 1 é opcional, então a 2 aparece sempre */}
            <QuestionBox
                condition={whoNeedsHelp !== ""}
                multiple={false}
                question={questions[1].question}
                options={questions[1].options}
                selected={helpType}
                setSelected={setHelpType}
            />

            <EmergencyWarning emergency={helpType === 1} whoNeedsHelp={whoNeedsHelp === 1} />

            {/* Etapa 2 — Localização */}
            <QuestionBox
                condition={helpType !== ""}
                multiple={false}
                question={questions[2].question}
                options={questions[2].options}
                selected={locationType}
                setSelected={handleLocationType}
            >
                {locationType !== "" && (
                    <LocationForm
                        key={locationType}
                        type={locationType}
                        data={locationData}
                        onChange={updateLocation}
                        confirmed={locationConfirmed}
                        onConfirm={confirmLocation}
                    />
                )}
            </QuestionBox>

            {/* Etapa 3 — Área de busca */}
            <QuestionBox
                condition={locationConfirmed}
                multiple={false}
                question={questions[3].question}
                options={questions[3].options}
                selected={searchArea}
                setSelected={handleSearchArea}
            >
                {searchArea === 2 && (
                    <Field label="Cidades de interesse (opcional)">
                        <input
                            className={inputClass}
                            placeholder="Ex.: Embu das Artes, Osasco"
                            value={extraCities}
                            onChange={(e) => setExtraCities(e.target.value)}
                        />
                        <span className="text-xs font-normal">
                            Separe as cidades por vírgula. Se deixar em branco, serão consideradas as localidades mais próximas.
                        </span>
                    </Field>
                )}
            </QuestionBox>

            {/* Etapa 4 — Filtros e preferências */}
            <QuestionBox
                condition={showFilters}
                multiple={true}
                optional={true}
                question={questions[4].question}
                options={questions[4].options}
                selected={filters}
                setSelected={setFilters}
                disabledOptions={hasCoords ? [] : [NEARBY_FILTER_ID]}
            >
                {!hasCoords && (
                    <p className="text-sm text-center">
                        Não é possível selecionar "Estabelecimentos próximos" pois não há coordenadas válidas
                        (localização atual ou um CEP/endereço).
                    </p>
                )}
            </QuestionBox>

            {showFilters && (
                <button
                    type="button"
                    onClick={handleSearch}
                    disabled={!canSearch}
                    className="rounded-xl px-8 py-4 bg-darkblue text-white font-bold shadow-md shadow-gray-500
                                cursor-pointer enabled:hover:scale-105 transition-all duration-400 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Buscar estabelecimentos
                </button>
            )}
        </div>
    );
}
