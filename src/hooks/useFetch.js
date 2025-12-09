import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

export const useFetch = (collectionName) => {
  const [data, setData] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!collectionName) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const colRef = collection(db, collectionName);
        const snapshot = await getDocs(colRef);
        const list = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setData(list);
      } catch (err) {
        console.error("Firestore Error:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collectionName]);

  return { data, loading, error };
};