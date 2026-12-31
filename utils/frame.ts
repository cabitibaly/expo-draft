import { Size } from "@/interfaces/frame";

export const MARGIN = 16;
export const RATIO = 3.7; // largeur / hauteur du cadre
export const MAX_WIDTH = 800;

export const getFrame = (screen: Size) => {
    const width = screen.width - MARGIN * 2;
    const height = width / RATIO;
    return { x: MARGIN, y: (screen.height - height) / 2, width, height };
};