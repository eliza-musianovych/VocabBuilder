import { useState } from "react";
import { UiContext } from "./UiContext";
import type { OwnWord } from "../types/wordTypes";

export function UiProvider({ children }: {children: React.ReactNode }) {
    const [isAddWordOpen, setIsAddWordOpen] = useState(false);
    const [isEditWordOpen, setIsEditWordOpen] = useState(false);
    const [editingWord, setEditingWord] = useState<OwnWord | undefined>();

    return (
        <UiContext.Provider 
        value={{ 
            isAddWordOpen,
            isEditWordOpen,
            editingWord,

            openAddWord: () => setIsAddWordOpen(true),
            closeAddWord: () => setIsAddWordOpen(false),

            openEditWord: (word: OwnWord) => {
                setEditingWord(word);
                setIsEditWordOpen(true);
            },
            closeEditWord: () => {
                setEditingWord(undefined);
                setIsEditWordOpen(false);
            },
         }}
         >
            {children}
        </UiContext.Provider>
    )
}