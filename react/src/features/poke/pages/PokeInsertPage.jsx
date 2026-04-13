import React, { useState } from 'react';
import { save } from '../api/PokeApi';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const PageWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh;
`;

const FormCard = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 320px;
  padding: 30px;
  border-radius: 16px;
  background-color: #fff;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 20px;
  font-size: 24px;
`;

const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #4a7dff;
  }
`;

const SubmitButton = styled.input`
  padding: 10px;
  border: none;
  border-radius: 8px;
  background-color: #4a7dff;
  color: white;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: #3a64d8;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.p`
  font-size: 13px;
  color: #555;
  margin: 0;
`;

function PokeInsertPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    telent: '',
  });

  async function handleSubmit(evt) {
    evt.preventDefault();
    await save(formData);
    alert('등록 성공');
    navigate(`/poke/list`);
  }

  function handleChange(evt) {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  }

  return (
    <PageWrapper>
      <FormCard onSubmit={handleSubmit}>
        <Title>포켓몬 등록</Title>
        <Field>
          <Label>포켓몬 이름</Label>
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </Field>
        <Field>
          <Label>포켓몬 특성</Label>
          <Input
            type="text"
            name="telent"
            value={formData.telent}
            onChange={handleChange}
          />
        </Field>
        <SubmitButton type="submit" value={'등록'} />
      </FormCard>
    </PageWrapper>
  );
}

export default PokeInsertPage;
