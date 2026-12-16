import css from './PrivateHeader.module.css'
import Logo from '../Logo/Logo';
import UserBar from '../UserBar/UserBar';
import UserNav from '../UserNav/UserNav';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import { FaArrowRightLong } from "react-icons/fa6";
import { logout } from '../../services/authServices';

type PrivateHeaderProps = {
    onMenuOpen: () => void;
};

export default function PrivateHeader ({ onMenuOpen }: PrivateHeaderProps) {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const handleLogout = async () => {
            try {
                await logout();
            } finally {
                setUser(null);
                localStorage.removeItem('token');
                navigate('/login');
            }
        };

    return (
        <header className={css.header}>
            <Logo />
            <UserNav type='header' />
            <div className={css.container}>
                <UserBar type='header'/>
                <button
                type='button'
                className={css.logoutBtn}
                onClick={handleLogout}
                > 
                    <p className={css.logout}>Log out</p>
                    <FaArrowRightLong
                    size={15}
                    color="var(--black)"
                    />
                </button>
                <button 
                onClick={onMenuOpen}
                type='button'
                className={css.burgerBtn} 
                aria-label='Open menu'               
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>
        </header>
    )
}