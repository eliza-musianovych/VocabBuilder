import { clsx } from 'clsx';
import css from './UserNav.module.css';
import { NavLink } from 'react-router-dom';

type UserNavProps = {
    type: 'header' | 'menu';
    onClose?: () => void;
};

export default function UserNav ({ type, onClose }: UserNavProps) {
    const isHeader = type === 'header';

    return (
        <nav className={clsx(isHeader && css.nav)}>
            <ul className={clsx(css.navList, isHeader && css.headerNav)}>
                <li>
                    <NavLink
                    to={'/dictionary'}
                    onClick={isHeader ? undefined : () => onClose?.()}
                    className={({ isActive }) => 
                        clsx(
                            css.navItem,
                            css[type],
                            {
                                [css.active]: isActive,
                                [css.activeMenu]: isActive && !isHeader,
                                [css.activeHeader]: isActive && isHeader,
                            }
                        )
                    }
                    >
                        Dictionary
                    </NavLink>
                </li>
                <li>
                    <NavLink
                    to={'/recommend'}
                    onClick={isHeader ? undefined : () => onClose?.()}
                    className={({ isActive }) => 
                        clsx(
                            css.navItem,
                            css[type],
                            {
                                [css.active]: isActive,
                                [css.activeMenu]: isActive && !isHeader,
                                [css.activeHeader]: isActive && isHeader,
                            }
                        )
                    }
                    >
                        Recommend
                    </NavLink>
                </li>
                <li>
                    <NavLink
                    to={'/training'}
                    onClick={isHeader ? undefined : () => onClose?.()}
                    className={({ isActive }) => 
                        clsx(
                            css[type],
                            {
                                [css.active]: isActive,
                                [css.activeMenu]: isActive && !isHeader,
                                [css.activeHeader]: isActive && isHeader,
                            }
                        )
                    }
                    >
                        Training
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}