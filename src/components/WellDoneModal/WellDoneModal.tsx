import type { AnswersResponse } from "../../types/wordTypes"
import css from "./WellDoneModal.module.css"

type WellDoneModalProps = {
    answer: AnswersResponse;
};

export default function WellDoneModal ({ answer }: WellDoneModalProps) {
    const correctAnswers = answer.filter(item => item.isDone);
    const wrongAnswers = answer.filter(item => !item.isDone);

    return (
        <div className={css.container}>
            <h3 className={css.title}>
                Well done
            </h3>
            <div className={css.answers}>
                <div className={css.answersContainer}>
                    <h4 className={css.answerTitle}>
                        Сorrect answers:
                    </h4>
                    <ul className={css.list}>
                        {correctAnswers.map(correctAnswer => {
                            if (correctAnswer.task === "ua") {
                                return(
                            <li
                            key={correctAnswer._id}
                            >
                                {correctAnswer.en}
                            </li>
                                )} else {
                                    return (
                                        <li
                                        key={correctAnswer._id}
                                        >
                                            {correctAnswer.ua}
                                        </li>
                                    )
                            }
                        })}
                    </ul>
                </div>
                <div className={css.answersContainer}>
                    <h4 className={css.answerTitle}>
                        Mistakes:
                    </h4>
                    <ul className={css.list}>
                    {wrongAnswers.map(wrongAnswer => {
                            if (wrongAnswer.task === "ua") {
                                return(
                            <li
                            key={wrongAnswer._id}
                            >
                                {wrongAnswer.en}
                            </li>
                                )} else {
                                    return (
                                        <li
                                        key={wrongAnswer._id}
                                        >
                                            {wrongAnswer.ua}
                                        </li>
                                    )
                            }
                        })}
                    </ul>
                    {correctAnswers.length - wrongAnswers.length >= 5 && (
                        <img 
                className={css.img}
                src="/img/open-orange-book-floating.png" 
                srcSet="/img/open-orange-book-floating.png 1x, /img/open-orange-book-floatingx2.png 2x"
                alt="open-orange-book-floating" 
            />)}
                </div>
            </div>
        </div>
    )
}