import { useLocation } from "react-router";
import { loadResultados } from "../utils/storage";

// Prioriza o state da navegação; se a página foi recarregada, cai no sessionStorage.
export function useResultados() {
    const { state } = useLocation();
    return state?.estabelecimentos ? state : loadResultados();
}
