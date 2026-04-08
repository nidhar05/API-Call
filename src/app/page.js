"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const fetchUser = async () => {
    try {
      const res = await fetch("https://randomuser.me/api/");
      const data = await res.json();
      setUser(data.results[0]);
    } catch (error) {
      console.log("Error fetching user:", error);
    }
  };

  const handleLogin = () => {
    setMessage("Login successfully");
  };

  const handleSignup = () => {
    setMessage("Signup successfully");
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div style={container}>

      <div style={topRight}>
        <button onClick={() => router.push("/chat")} style={btnPrimary}>Chat</button>
        <button onClick={handleLogin} style={btnPrimary}>Login</button>
        <button onClick={handleSignup} style={btnSecondary}>Signup</button>
      </div>

      {message && (
        <p style={messageStyle}>{message}</p>
      )}

      <h1 style={title}>Random User Generator</h1>

      {user && (
        <div>
          <img src={user.picture.large} alt="user" style={{ paddingLeft: "70px" }} />

          <h2 style={nameStyle}>
            {user.name.first} {user.name.last}
          </h2>

          <p style={text}>EMAIL: {user.email}</p>
          <p style={text}>COUNTRY: {user.location.country}</p>
        </div>
      )}

      <button onClick={fetchUser} style={newUserBtn}>
        Get New User
      </button>
    </div>
  );
}

const container = {
  position: "relative", // 🔥 IMPORTANT
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100vh",
  fontFamily: "Arial, sans-serif",
  backgroundColor: "#064d61",
};

const topRight = {
  position: "absolute",
  top: "20px",
  right: "20px",
  display: "flex",
  gap: "10px",
};

const btnPrimary = {
  padding: "10px 16px",
  backgroundColor: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnSecondary = {
  padding: "10px 16px",
  backgroundColor: "#e0e7ff",
  color: "#4f46e5",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const messageStyle = {
  color: "#22c55e",
  fontSize: "18px",
  marginBottom: "10px",
  fontWeight: "bold",
};

const title = {
  marginBottom: "20px",
  fontSize: "30px",
  color: "black",
  fontWeight: "bold",
};

const nameStyle = {
  color: "black",
  textAlign: "center",
  marginTop: "10px",
  fontSize: "24px",
};

const text = {
  color: "black",
  textAlign: "center",
};

const newUserBtn = {
  marginTop: "20px",
  padding: "10px 20px",
  fontSize: "16px",
  cursor: "pointer",
  backgroundColor: "#101345",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
};