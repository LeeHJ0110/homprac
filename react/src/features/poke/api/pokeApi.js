import api from '../../../app/api/axios';

export async function save(vo) {
  return await api.post(`poke`, vo);
}
export async function findAll() {
  return await api.get(`poke`);
}
export async function findById(id) {
  return await api.get(`poke/${id}`);
}
export async function deleteById(id) {
  return await api.delete(`poke/${id}`);
}
export async function updateTitleAndPriceById(vo) {
  return await api.put(`poke/${vo.id}`, vo);
}
