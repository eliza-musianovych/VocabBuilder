import css from "./Ukraine.module.css"

export default function Ukraine () {
    return (
        <div className={css.container}>
            <svg
                            className={css.icon}
                            width={28}
                            height={28}
                            >
                                <use href='/sprite.svg#icon-ukraine' />
                            </svg>
                            Ukrainian
        </div>
    )
}