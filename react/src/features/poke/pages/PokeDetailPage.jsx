import React, { useEffect } from 'react';
import usePoke from '../hooks/usePoke';
import BookDetailText from './components/detail/BookDetailText';
import BookDetailContent from './components/detail/BookDetailContent';
import { useNavigate, useParams } from 'react-router-dom';

function PokeDetailPage() {
  const { id } = useParams();
  const { loading, error, fetchPokeVoById } = usePoke();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPokeVoById(id);
  }, [id]);

  if (loading) return <h1>로딩중...</h1>;
  if (error) return <h1>에러발생...</h1>;
  return (
    <>
      <BookDetailText />
      <BookDetailContent />
      <button
        onClick={() => {
          navigate(`/poke/edit/${id}`);
        }}
      >
        수정
      </button>
      <button
        onClick={async () => {
          await deleteById(id);
          alert('삭제 완료 !');
          navigate(`/poke/list`);
        }}
      >
        삭제
      </button>
    </>
  );
}

export default PokeDetailPage;
