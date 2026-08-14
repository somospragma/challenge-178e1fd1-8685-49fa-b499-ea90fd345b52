import { useState, useEffect } from 'react';

export const useData = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setData({ message: 'Datos cargados' });
      setLoading(false);
    }, 2000);
  }, []);

  return { data, loading };
};