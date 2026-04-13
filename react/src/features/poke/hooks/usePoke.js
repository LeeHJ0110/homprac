import { useDispatch, useSelector } from 'react-redux';
import { findAll, findById } from '../api/PokeApi';
import { setError, setLoading, setVo, setVoList } from '../store/pokeSlice';

export default function usePoke() {
  const dispatch = useDispatch();
  const { error, loading, voList, vo } = useSelector((state) => state.poke);

  async function fetchPokeVoList() {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const resp = await findAll();
      dispatch(setVoList(resp.data));
    } catch (e) {
      dispatch(setError(e));
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function fetchPokeVoById(id) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const resp = await findById(id);
      dispatch(setVo(resp.data));
    } catch (e) {
      dispatch(setError(e));
    } finally {
      dispatch(setLoading(false));
    }
  }

  return { voList, fetchPokeVoList, loading, error, vo, fetchPokeVoById };
}
