import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateTitleAndPriceById } from '../../../api/PokeApi';
import usePoke from '../../../hooks/usePoke';

function BookEditForm() {
  const { vo } = usePoke();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: vo.id,
    name: vo.name,
    telent: vo.telent,
  });

  async function handleSubmit(evt) {
    evt.preventDefault();
    await updateTitleAndPriceById(formData);
    alert('수정성공');
    navigate(`/poke/detail/${vo.id}`);
  }

  function handleChange(evt) {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h3>포켓몬번호 : {vo.id}</h3>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="telent"
          value={formData.telent}
          onChange={handleChange}
        />
        <input type="submit" value={'수정'} />
      </form>
    </>
  );
}

export default BookEditForm;
