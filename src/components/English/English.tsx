import css from "./English.module.css"

export default function English () {
    return (
        <div className={css.container}>
            <svg
                            className={css.icon}
                            width={28}
                            height={28}
                            >
                                <use href='/sprite.svg#icon-united-kingdom' />
                            </svg>
                            English
        </div>
    )
}