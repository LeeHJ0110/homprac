import { Route, Routes } from 'react-router-dom';
import './App.css';
import PokeInsertPage from './features/poke/pages/PokeInsertPage';
import PokeListPage from './features/poke/pages/PokeListPage';
import PokeDetailPage from './features/poke/pages/PokeDetailPage';
import PokeEditPage from './features/poke/pages/PokeEditPage';
import DefaultLayout from './app/layouts/Default';

function App() {
  return (
    <>
      <Routes>
        <Route path="/*" element={<DefaultLayout />}>
          <Route index element={<h1>HOME PAGE ~~~</h1>} />
          <Route path="poke/*">
            <Route path="insert" element={<PokeInsertPage />} />
            <Route path="list" element={<PokeListPage />} />
            <Route path="detail/:id" element={<PokeDetailPage />} />
            <Route path="edit/:id" element={<PokeEditPage />} />
          </Route>
          <Route path="*" element={<h1>ERROR PAGE ~~~</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
