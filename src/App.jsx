import "./App.css";
import useUser from "./hooks/useUsers";
import { Toaster } from "react-hot-toast";

function App() {
  const { users, loading } = useUser();

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#333", color: "#fff" },
        }}
      />

      <div className="app-container">
        <h1>Axios Instance Demo</h1>
        <h3>User list:</h3>

        {loading ? (
          <ul className="user-list">
            {Array.from({ length: 6 }).map((_, index) => (
              <li className="user-card shimmer-card" key={index}>
                <div className="shimmer-line shimmer-title" />
                <div className="shimmer-line" />
                <div className="shimmer-line shimmer-short" />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="user-list">
            {users.map((user) => (
              <li className="user-card" key={user.id}>
                <h4>{user.name}</h4>
                <p>{user.email}</p>
                <p>{user.phone}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default App;