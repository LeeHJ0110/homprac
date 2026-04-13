import React from 'react';
import usePoke from '../../../hooks/usePoke';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const PageWrapper = styled.div`
  display: flex;
  justify-content: center;
`;
const TableWrapper = styled.div`
  width: 800px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  margin: 0 auto;
`;

const Th = styled.th`
  padding: 12px;
  background-color: #f5f6f8;
  font-weight: 600;
  border-bottom: 2px solid #ddd;
  text-align: center;
`;

const Tr = styled.tr`
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f0f4ff;
  }
`;

const Td = styled.td`
  padding: 12px;
  border-bottom: 1px solid #eee;
  text-align: center;
`;

function PokeListTable() {
  const { voList } = usePoke();
  const navigate = useNavigate();
  return (
    <PageWrapper>
      <TableWrapper>
        <StyledTable>
          <thead>
            <tr>
              <Th>포켓몬 번호</Th>
              <Th>포켓몬 이름</Th>
              <Th>포켓몬 특성</Th>
            </tr>
          </thead>
          <tbody>
            {voList.map((vo) => {
              return (
                <Tr
                  key={vo.id}
                  onClick={() => {
                    navigate(`/poke/detail/${vo.id}`);
                  }}
                >
                  <Td>{vo.id}</Td>
                  <Td>{vo.name}</Td>
                  <Td>{vo.telent}</Td>
                </Tr>
              );
            })}
          </tbody>
        </StyledTable>
      </TableWrapper>
    </PageWrapper>
  );
}

export default PokeListTable;
