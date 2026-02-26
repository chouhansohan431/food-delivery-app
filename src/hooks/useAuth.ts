import {useMemo} from 'react';
import {useAppSelector} from '../redux/hooks';

export const useAuth = () => {
  const {isAuthenticated, user, loading, error} = useAppSelector(state => state.auth);

  return useMemo(
    () => ({isAuthenticated, user, loading, error}),
    [error, isAuthenticated, loading, user],
  );
};
