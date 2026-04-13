import React from 'react';
import styled from 'styled-components';

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #333;
  text-align: center;
`;
function PokeListText() {
  return (
    <>
      <Title>포켓몬 목록</Title>
    </>
  );
}

export default PokeListText;
