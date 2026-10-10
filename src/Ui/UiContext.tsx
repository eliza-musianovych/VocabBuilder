import { createContext } from "react";
import type { OwnWord } from "../types/wordTypes";

type UiContextType = {
    isAddWordOpen: boolean;
    isEditWordOpen: boolean;

    openAddWord: () => void;
    closeAddWord: () => void;

    openEditWord: (word: OwnWord) => void;
    closeEditWord: () => void;

    editingWord?: OwnWord;
}

export const UiContext = createContext<UiContextType | null>(null);