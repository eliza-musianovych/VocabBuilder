import css from './UserBar.module.css';
import { useAuth } from "../../auth/useAuth";
import clsx from 'clsx';
import { FaUser } from "react-icons/fa6";

type UserBarProps = {
    type: 'header' | 'menu';
};

export default function UserBar ({ type }: UserBarProps) {
    const { user } = useAuth();
    const isHeader = type === 'header';

    return (
        <div className={css.container}>
        <p className={clsx(css.userName, !isHeader && css.userNameMenu)}>{user?.name}</p>
        <div className={clsx(css.userIcon, isHeader && css.userIconHeader)}>
            {isHeader ? 
            <FaUser 
            size={14}
            color='rgba(252, 252, 252, 0.7)'
            /> :
            <FaUser 
            size={14}
            color='var(--green)'
            />
            }
        </div>
        </div>
    )
}