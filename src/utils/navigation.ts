import { useHistory } from 'react-router-dom';

export const useNavigation = () => {
  const history = useHistory();

  const navigateTo = (path: string) => {
    history.push(path);
  };

  return { navigateTo };
};