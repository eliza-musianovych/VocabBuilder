import { NavLink } from 'react-router-dom';
import css from './LearningActions.module.css'
import { useUi } from '../../Ui/useUi';
import { 
    FaArrowRightLong,
    FaPlus
 } from "react-icons/fa6";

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
                <FaPlus 
                size={15}
                color='var(--green)'
                />
            </button>}
            <NavLink 
            to={'/training'}
            className={css.btn}
            >
                Train oneself 
                <FaArrowRightLong 
                size={15}
                color='var(--green)'
                />
            </NavLink>
        </div>
    )
}