import css from './AddToDictionary.module.css'
import { useQueryClient } from '@tanstack/react-query';
import { addNewWordById } from '../../services/wordServices';
import { FaArrowRightLong } from "react-icons/fa6";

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

    const queryClient = useQueryClient();

    const handleClick = async () => {
        try {
            await addNewWordById(value);

            await queryClient.invalidateQueries({
              queryKey: ['statistics'],
            });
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
            <FaArrowRightLong
                                        size={20}
                                        color="var(--green)"
                                        />
          </button>
    )
}