import { useState, useEffect } from "react";

function useCountry(code) {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false); // ✅ start false
  const [error, setError] = useState(null);

  useEffect(() => {
    // ✅ handle empty code properly
    if (!code) {
      setCountry(null);
      setLoading(false);
      return;
    }

    let isMounted = true; // ✅ cleanup flag

    setLoading(true);
    setError(null);

    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch country data");
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setCountry(data[0]); // ✅ correct extraction
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false; // ✅ prevents memory leak
    };
  }, [code]);

  return { country, loading, error };
}

export default useCountry;