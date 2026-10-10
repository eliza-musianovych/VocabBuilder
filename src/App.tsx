import { 
  Routes,
  Route,
  Navigate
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

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const openMenu = () => setIsMenuOpen(true);

  const { isAddWordOpen } = useUi();
  const { closeAddWord } = useUi();

  const { isEditWordOpen } = useUi();
  const { closeEditWord } = useUi();
  const { editingWord } = useUi();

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
    </>
  )
};

export default App;

