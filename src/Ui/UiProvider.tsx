import { useState } from "react";
import { UiContext } from "./UiContext";
import type{ AnswersResponse, OwnWord } from "../types/wordTypes";

export function UiProvider({ children }: {children: React.ReactNode }) {
    const [isAddWordOpen, setIsAddWordOpen] = useState(false);
    const [isEditWordOpen, setIsEditWordOpen] = useState(false);
    const [editingWord, setEditingWord] = useState<OwnWord | undefined>();
    const [isWellDoneOpen, setIsWellDoneOpen] = useState(false);
    const [answer, setAnswer] = useState<AnswersResponse | undefined>();

    return (
        <UiContext.Provider 
        value={{ 
            isAddWordOpen,
            isEditWordOpen,
            editingWord,
            isWellDoneOpen,
            answer,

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

            openWellDone: (answer: AnswersResponse) => {
                setAnswer(answer);
                setIsWellDoneOpen(true);
            },
            closeWellDone: () => {
                setAnswer(undefined);
                setIsWellDoneOpen(false);
            }
         }}
         >
            {children}
        </UiContext.Provider>
    )
}