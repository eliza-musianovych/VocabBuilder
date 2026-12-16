import css from './NoTask.module.css'

import { Link } from "react-router-dom"
import { useUi } from "../../Ui/useUi"

export default function NoTasks () {
    const { openAddWord } = useUi();
    return (
        <section className={css.section}>
            <div className={css.container}>
                <div>
                    <h2
                    className={css.title}
                    >
                        You don't have a single word to learn right now.
                    </h2>
                    <p
                    className={css.text}
                    >
                        Please create or add a word to start the workout. We want to improve your vocabulary and develop your knowledge, so please share the words you are interested in adding to your study.
                    </p>
                </div>

                <div className={css.btnContainer}>
                    <Link
                    to={"/dictionary"}
                    onClick={openAddWord}
                    className={css.addBtn}
                    >
                        Add word
                    </Link>
                    <button
                    className={css.cancel}>
                        Cancel
                    </button>
                </div>
            </div>

            <img 
                className={css.img}
                src="/img/blood-report.png" 
                srcSet="/img/blood-report.png 1x, /img/blood-reportx2.png 2x"
                alt="blood-report" 
            />

        </section>
    )
}