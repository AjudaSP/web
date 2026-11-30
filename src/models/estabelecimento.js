const toNum = (v) => {
    if (v === null || v === undefined || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
};

const flag = (v) => v === 1 || v === "1" || v === true || v === "SIM";

/** Transforma o objeto do backend em formato melhor para o frontend */
export function normalizeEstabelecimento(raw, index) {
    return {
        id: `${index}-${raw.nome_fantasia ?? "estabelecimento"}`,
        nome: raw.nome_fantasia || "Estabelecimento sem nome",
        cep: raw.codigo_cep_estabelecimento || "",
        endereco: raw.endereco_estabelecimento || "",
        numero: raw.numero_estabelecimento || "",
        bairro: raw.bairro_estabelecimento || "",
        telefone: raw.numero_telefone_estabelecimento || "",
        latitude: toNum(raw.latitude_estabelecimento_decimo_grau),
        longitude: toNum(raw.longitude_estabelecimento_decimo_grau),
        turno: raw.descricao_turno_atendimento || "",
        atendeSus: flag(raw.estabelecimento_faz_atendimento_ambulatorial_sus),
        servicos: {
            "Centro cirúrgico": flag(raw.estabelecimento_possui_centro_cirurgico),
            "Centro obstétrico": flag(raw.estabelecimento_possui_centro_obstetrico),
            "Centro neonatal": flag(raw.estabelecimento_possui_centro_neonatal),
            "Atendimento hospitalar": flag(raw.estabelecimento_possui_atendimento_hospitalar),
            "Atendimento ambulatorial": flag(raw.estabelecimento_possui_atendimento_ambulatorial),
            "Serviço de apoio": flag(raw.estabelecimento_possui_servico_apoio)
        }
    };
}

export const temCoordenadas = (e) => e.latitude !== null && e.longitude !== null;
