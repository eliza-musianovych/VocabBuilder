import { createContext } from "react";
import type { AnswersResponse, OwnWord } from "../types/wordTypes";

type UiContextType = {
    isAddWordOpen: boolean;
    isEditWordOpen: boolean;
    isWellDoneOpen: boolean;

    openAddWord: () => void;
    closeAddWord: () => void;

    openEditWord: (word: OwnWord) => void;
    closeEditWord: () => void;

    editingWord?: OwnWord;

    openWellDone: (answer: AnswersResponse) => void;
    closeWellDone: () => void;

    answer?: AnswersResponse;
}

export const UiContext = createContext<UiContextType | null>(null);