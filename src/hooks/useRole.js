import { useEffect, useState } from "react";
import useAuth from "./useAuth";

export default function useRole() {
  const { user } = useAuth();

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) {
      setLoading(false);
      return;
    }

    fetch(
      `http://localhost:5000/users/role/${user.email}`
    )
      .then((res) => res.json())
      .then((data) => {
        setRole(data.role);
        setLoading(false);
      });
  }, [user]);

  return { role, loading };
}