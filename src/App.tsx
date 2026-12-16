import { 
  Routes,
  Route,
  Navigate,
  useNavigate
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Login from './pages/Login';
import Register from './pages/Register';
import Header from './components/Header/Header';
import PrivateRoutes from './routing/PrivateRoutes';
import Dictionary from './pages/Dictionary';
import Sidebar from './components/Sidebar/Sidebar';
import { useState } from 'react';
import PublicRoutes from './routing/PublicRoutes';
import Modal from './components/Modal/Modal';
import AddWordForm from './components/AddWordForm/AddWordForm';
import { useUi } from './Ui/useUi';
import EditForm from './components/EditForm/EditForm';
import Recommend from './pages/Recommend';
import Training from './pages/Training';
import WellDoneModal from './components/WellDoneModal/WellDoneModal';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const openMenu = () => setIsMenuOpen(true);

  const { isAddWordOpen } = useUi();
  const { closeAddWord } = useUi();

  const { isEditWordOpen } = useUi();
  const { closeEditWord } = useUi();
  const { editingWord } = useUi();

  const { isWellDoneOpen } = useUi();
  const { closeWellDone } = useUi();
  const { answer } = useUi();

  const navigate = useNavigate();

  return (
    <>
    <Toaster position='top-right'/>
      <Header onMenuOpen={openMenu}/>
      <Sidebar isOpen={isMenuOpen} onClose={closeMenu} />
    
      <Routes>
        <Route path='/' element={<Navigate to='/register' replace />} />
        
        <Route element={<PublicRoutes />}>
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
        </Route>

        <Route element={<PrivateRoutes />}>
          <Route path='/dictionary' element={<Dictionary />} />
          <Route path='/recommend' element={<Recommend />} />
          <Route path='/training' element={<Training />} />
        </Route>     
      </Routes>

      {isAddWordOpen && 
      <Modal onClose={closeAddWord}>
        <AddWordForm />
      </Modal>
      }
      
      {isEditWordOpen && editingWord &&
      <Modal onClose={closeEditWord}>
        <EditForm word={editingWord}/>
      </Modal>}

      {isWellDoneOpen &&  answer &&
      <Modal 
      onClose={() => {
        closeWellDone();
        navigate("/dictionary", { replace: true });
      }}
        >
        <WellDoneModal answer={answer}/>
      </Modal>}
    </>
  )
};

export default App;

