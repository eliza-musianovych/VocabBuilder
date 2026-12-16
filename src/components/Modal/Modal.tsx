import css from './Modal.module.css'
import { createPortal } from 'react-dom'
import { useEffect } from 'react';
import { CgClose } from "react-icons/cg";

type ModalProps = {
    children: React.ReactNode;
    onClose: () => void;
}

export default function Modal ({ children, onClose }: ModalProps) {
    const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };
  
  useEffect(() => {
	  const handleKeyDown = (e: KeyboardEvent) => {
	    if (e.key === "Escape") {
	      onClose();
	    }
	  };
	
	  document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
	
	  return () => {
	    document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
	  };
	}, [onClose]);

    return createPortal(
        <div 
        className={css.backdrop}
        onClick={handleBackdropClick}
        aria-modal='true'
        >
            <div className={css.modal}>
                <button
                className={css.closebtn}
                onClick={onClose}
                aria-label='Close modal'
                >
                    <CgClose
                    className={css.closeBtn}
                    size={32}
                    color='#FCFCFC'
                    />
                </button>
                {children}
            </div>
        </div>,
        document.body
    );
}