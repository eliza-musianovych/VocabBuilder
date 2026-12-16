import css from "./TrainingForm.module.css"
import { useState } from 'react';
import type { AnswersWord, TaskWord } from '../../types/wordTypes'
import Ukraine from '../Ukraine/Ukraine';
import English from '../English/English';
import { FaArrowRightLong } from "react-icons/fa6";
import toast from "react-hot-toast";

type TrainingFormProps = {
    task: TaskWord;
    handleSummit: (answer?: AnswersWord) => void;
    lastTask: boolean;
};

export default function TrainingForm ({ 
    task, 
    handleSummit,
    lastTask 
}: TrainingFormProps) {
    const [text, setText] = useState('');

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (lastTask) return;

        if (!text.trim()) {
            handleSummit();
            return;
        };

        const formattedText = text.charAt(0).toUpperCase() + text.slice(1);

        const answer = {
            "_id": task._id,
            "en": task.en ?? formattedText,
            "ua": task.ua ?? formattedText,
            "task": task.task,
        };

        handleSummit(answer);
        setText('');
    };

    const isCorrectKeyboard = (value: string) => {
        const uaRegex = /^[а-яіїєґА-ЯІЇЄҐ\s'-]*$/;
        const enRegex = /^[a-zA-Z\s'-]*$/;

        return task.task === "ua"
        ? uaRegex.test(value)
        : enRegex.test(value);
    };

    const handleChange = (value: string) => {
        if (isCorrectKeyboard(value)) {
            setText(value);
        } else {
            toast.error(
                task.task === "ua"
                ? "Switch your keyboard to Ukraine layout!"
                : "Switch your keyboard to English layout!"
            );
        }
    };

    return (
        <form 
            action="subbmit"
            onSubmit={onSubmit}
            className={css.form}
            >
                <div className={css.inputContainer}>
                    <input
                    autoFocus
                    className={css.input}
                    type="text"
                    placeholder='Введіть переклад'
                    value={text}
                    onChange={(e) => handleChange(e.target.value)}
                    />
                    <label className={css.label}>
                        <Ukraine />
                    </label>
                    <button
                        className={css.nextBtn}
                        type='submit'
                        hidden={lastTask}
                        >
                            Next
                            <FaArrowRightLong
                            width={15}
                            height={9}
                            color="var(--green)"
                            />
                        </button>
                </div>
                <div className={css.inputContainer}>
                    <p>{task.en ?? task.ua}</p>
                    <div className={css.taskLabel}>
                        <English />
                    </div>
                </div>
        </form>
    )
}