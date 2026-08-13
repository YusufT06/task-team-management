import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCurrentUser } from '../store/store';
import { TOKEN_KEY } from '../utils/constants';

export const useAuthInit = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token =
      localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
    if (token) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch]);
};

export default useAuthInit;
