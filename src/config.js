export const API_URL = (
    import.meta.env.VITE_API_URL ?? "https://ranked-brunch-send.ngrok-free.dev"
).replace(/\/$/, "");

export const ROUTES = {
    busca: "/pesquisa",
    resultados: "/resultados"
};