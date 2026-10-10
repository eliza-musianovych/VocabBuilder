import css from './ActionsBtn.module.css'

import axios from 'axios';
import toast from 'react-hot-toast';
import type { OwnWord } from '../../types/wordTypes'
import { useUi } from '../../Ui/useUi';
import { deleteUsersWord } from '../../services/wordServices';
import { useQueryClient } from '@tanstack/react-query';
import { FaRegTrashAlt } from "react-icons/fa";
import { LuPen } from "react-icons/lu";

type ActionBtnProps = {
    word: OwnWord,
    onClose: () => void,
}

export default function ActionBtn ({ word, onClose }: ActionBtnProps) {
    const { openEditWord } = useUi();

    const queryClient = useQueryClient();

    const handleDelete = async () => {
        try {
            await deleteUsersWord(word._id);

            queryClient.invalidateQueries({
                queryKey: ['words']
            });
            queryClient.invalidateQueries({
                queryKey: ['statistics']
            });

            onClose();
            } catch (error: unknown) {
                if (axios.isAxiosError(error)) {
                const status = error.response?.status;

                switch (status) {
                  case 400:
                    toast.error('Будь ласка, перевірте введені дані.');
                    break;
                  case 401:
                    toast.error('Таке слово не знайдено');
                    break;
                  case 404:
                    toast.error('Послугу не знайдено');
                    break;
                  case 500:
                    toast.error('Сталася помилка на сервері. Спробуйте пізніше.');
                    break;
                  default:
                    toast.error('Щось пішло не так. Спробуйте ще раз.');
                }
              } else {
                toast.error('Невідома помилка.');
              }
            } 
        };

    return(
        <div className={css.container}>
            <button
            type='button'
            className={css.btn}
            onClick={() => openEditWord(word)}
            >
                <LuPen size={16} color='var(--green)'/>
                Edit
            </button>
            <button
            type='button'
            className={css.btn}
            onClick={handleDelete}
            >
                <FaRegTrashAlt size={16} color='var(--green)'/>
                Delete
            </button>
        </div>
    )
}