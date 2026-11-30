// Guarda o último resultado para a página não perder os dados ao recarregar
const KEY = "ultima_busca";

export function saveResultados(data) {
    try {
        sessionStorage.setItem(KEY, JSON.stringify(data));
    } catch { /* storage indisponível: segue sem persistir */ }
}

export function loadResultados() {
    try {
        const raw = sessionStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}
