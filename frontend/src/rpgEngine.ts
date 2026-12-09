export type Dificultad = 'facil' | 'media' | 'Dificil';

export interface Mision {
    id: string;
    titulo: string;
    categoria: string;
    dificultad: Dificultad;
    xp: number;
    completada: boolean;
}

export interface PerfilJugador {
    nombre: string;
    xpActual: number;
    xpSiguienteNivel: number;
    misionCompletadaTotal: number;
}

const XP_POR_DIFICULTAD: Record<Dificultad, number> = {
    facil: 10,
    media: 25,
    Dificil: 50,
};