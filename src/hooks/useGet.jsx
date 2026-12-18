import axios from 'axios';
import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

function useGet(url) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url || !API_URL) return;

        let cancelled = false;
        async function getData() {
            setLoading(true);
            setError(null);
            try {
                const cleanPath = String(url).replace(/^\/+/, '');
                const res = await axios.get(`${API_URL}/${cleanPath}`);
                if (!cancelled) {
                    setData(res.data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err);
                    console.error(err);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }
        getData();

        return () => {
            cancelled = true;
        };
    }, [url]);

    return { data, loading, error };
}

export default useGet;