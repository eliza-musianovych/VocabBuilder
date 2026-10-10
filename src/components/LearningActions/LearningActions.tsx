import { NavLink } from 'react-router-dom';
import css from './LearningActions.module.css'
import { useUi } from '../../Ui/useUi';

export default function LearningActions ({ type }: { type: 'dictionary' | 'recommend' }) {
    const { openAddWord } = useUi();

    return(
        <div 
        className={css.container}
        >
            {type === 'dictionary' && <button
            type='button'
            className={css.btn}
            onClick={openAddWord}
            >
                Add word 
                <svg
                className={css.icon}
                width={20}
                height={20}
                >
                    <use href='/sprite.svg#icon-plus' />
                </svg>
            </button>}
            <NavLink 
            to={'/training'}
            className={css.btn}
            >
                Train oneself 
                <svg
                className={css.icon}
                width={20}
                height={20}
                >
                    <use href='/sprite.svg#icon-switch-horizontal-01' />
                </svg>
            </NavLink>
        </div>
    )
}