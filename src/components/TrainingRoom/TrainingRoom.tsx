import css from "./TrainingRoom.module.css"
import type { 
    AnswersWord, 
    TaskWord,
    AnswersRequest, 
    AnswersResponse,
} from "../../types/wordTypes";
import TrainingForm from "../TrainingForm/TrainingForm";
import { useState } from "react";
import ProgressCell from "../ProgressCell/ProgressCell";
import { useMutation } from "@tanstack/react-query";
import { postAnswers } from "../../services/wordServices";
import { useUi } from "../../Ui/useUi";
import { useNavigate } from "react-router-dom";

type TrainingRoomProps = {
    tasks: TaskWord[];
};

export default function TrainingRoom ({ tasks }: TrainingRoomProps) {
    const navigate = useNavigate();
    const { openWellDone } = useUi();

    const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
    const [answers, setAnswers] = useState<AnswersRequest>([]);

    const handleSummit = (answer?: AnswersWord) => {
        if (answer) {
            setAnswers(prev => [...prev, answer])
        };
        
        setCurrentTaskIndex(prev => prev + 1);
    };

    const value = tasks.length
    ? Math.round((currentTaskIndex / tasks.length) * 100)
    : 0;

    const lastTask = currentTaskIndex === (tasks.length - 1);

    const { mutate, isPending } = useMutation<
    AnswersResponse,
    Error,
    AnswersRequest
    >({
        mutationFn: (answers) => postAnswers(answers),
        onSuccess: (data) => {
            console.log(data);
            openWellDone(data);
        },
    });

    return (
        <div className={css.container}>
            <ProgressCell 
                value={value ?? 0} 
                isTablet={false} 
                isTraining={true}
            />
            <TrainingForm 
                key={tasks[currentTaskIndex]._id}
                task={tasks[currentTaskIndex]}
                handleSummit={handleSummit}
                lastTask={lastTask}
            />

            <div className={css.btnContainer}>
                <button
                type="submit"
                className={css.saveBtn}
                onClick={() => mutate(answers)}
                disabled={isPending}
                >
                    {isPending ? "Saving..." : "Save"}
                </button>
                <button
                className={css.cancel}
                onClick={() => {
                    navigate("/dictionary", { replace: true })
                }}
                >
                    Cancel
                </button>
            </div>
        </div>
    )
}