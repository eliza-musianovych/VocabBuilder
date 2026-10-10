import css from './ErrorText.module.css'

interface ErrorTextProps { 
    msg: string; 
}

export default function ErrorText ({ msg }: ErrorTextProps) {
     return (<span className={css.error}>
                <svg 
                className={css.messageIcon}
                width={16}
                 height={16}
                >
                    <use href='/sprite.svg#icon-error-warning-fill' />
                </svg>
                {msg}
            </span>)
}