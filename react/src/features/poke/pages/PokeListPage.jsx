import React, { useEffect } from 'react';
import useBook from '../hooks/usePoke';
import PokeListText from './components/list/PokeListText';
import PokeListTable from './components/list/PokeListTable';

function PokeListPage() {
  const { loading, error, fetchPokeVoList } = useBook();

  useEffect(() => {
    fetchPokeVoList();
  }, []);

  if (error) return <h1>error 발생 !</h1>;
  if (loading) return <h1>로딩중...</h1>;
  return (
    <>
      <PokeListText />
      <PokeListTable />
    </>
  );
}

export default PokeListPage;
