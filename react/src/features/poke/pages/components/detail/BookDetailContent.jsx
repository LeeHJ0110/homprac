import React from 'react';
import usePoke from '../../../hooks/usePoke';

function BookDetailContent() {
  const { vo } = usePoke();

  return (
    <>
      <div>
        <h3>번호 : {vo.id}</h3>
        <h3>제목 : {vo.name}</h3>
        <h3>특성 : {vo.telent}</h3>
        <h3>생성일시 : {vo.createAt}</h3>
        <h3>수정일시 : {vo.modifiedAt}</h3>
      </div>
    </>
  );
}

export default BookDetailContent;
