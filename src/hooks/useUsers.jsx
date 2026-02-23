// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { showError, showInfo, showSuccess } from "../utils/toast";

// export default function useUsers() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         showInfo("Fetching users...");

//         const response = await api.get("/users");

//         setUsers(response.data);

//         showSuccess("Users loaded successfully!");
//       } catch (error) {
//         showError("Failed to fetch users");
//         console.error(error);
//       }
//     };

//     fetchUsers();
//   }, []);

//   return users;
// }

import { useEffect, useState } from "react";
import api from "../api/axios";
import { showError, showInfo, showSuccess } from "../utils/toast";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);   // 👈 loading state
  const [error, setError] = useState(null);        // 👈 optional error state

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);      // 👈 start loading
      setError(null);

      try {
        showInfo("Fetching users...");

        const response = await api.get("/users");

        setUsers(response.data);
        showSuccess("Users loaded successfully!");
      } catch (err) {
        setError("Failed to fetch users");
        showError("Failed to fetch users");
        console.error(err);
      } finally {
        setLoading(false);   // 👈 stop loading (always runs)
      }
    };

    fetchUsers();
  }, []);

  return { users, loading, error };
}