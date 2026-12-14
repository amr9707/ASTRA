import { useEffect, useState } from "react";
import { getPlanets } from "../api/planetsApi.js";

// هوك مخصص (custom hook): بيجيب بيانات الكواكب من الـ API، وبيرجع
// حالتها عشان أي مكوّن يستخدمه بدون ما يكرر نفس كود useEffect/useState.
export function usePlanets() {
  const [planets, setPlanets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    getPlanets()
      .then((planetData) => {
        if (isMounted) setPlanets(planetData);
      })
      .catch((error) => {
        if (isMounted) setErrorMessage(error.message);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { planets, isLoading, errorMessage };
}
