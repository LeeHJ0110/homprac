import React from 'react';
import NavItem from './NavItem';
import styled from 'styled-components';

const StyledNav = styled.nav`
  display: flex;
  justify-content: space-evenly;
  align-items: center;
`;

function Nav() {
  return (
    <StyledNav>
      <NavItem url="/poke/insert" str="포켓몬 등록" />
      <NavItem url="/poke/list" str="포켓몬 목록" />
      <NavItem url="/" str="홈" />
      <NavItem url="/zxczxczxczxczxczxc" str="에러" />
    </StyledNav>
  );
}

export default Nav;
