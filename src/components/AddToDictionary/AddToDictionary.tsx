import css from './AddToDictionary.module.css'
import { addNewWordById } from '../../services/wordServices'

type AddToDictionaryProps = {
    value: string,
    isTablet: boolean,
    onSuccess: () => void;
}

export default function AddToDictionary ({ 
    value, 
    isTablet,
    onSuccess
}: AddToDictionaryProps) {

    const handleClick = async () => {
        try {
            await addNewWordById(value);
            onSuccess();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <button
          type='button'
            className={css.addBtn}
            onClick={handleClick}
          >
            {isTablet && <p className={css.text}>Add to dictionary</p>}
            <svg
                className={css.icon}
                width={20}
                height={20}
                >
                    <use href='/sprite.svg#icon-switch-horizontal-01' />
                </svg>
          </button>
    )
}