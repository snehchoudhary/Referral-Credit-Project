import React, { useEffect, useState } from "react";
import API from "../api/api";
import useAuthStore from "../stores/useAuthStore";

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef2f3, #dfe9f3)",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
  };

  const container = {
    maxWidth: "900px",
    margin: "0 auto",
  };

  const card = {
    background: "white",
    padding: "25px",
    borderRadius: "18px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    border: "1px solid #e5e5e5",
    transition: "0.3s",
  };

  const cardHover = {
    ...card,
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
  };

  const header = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  };

  const logoutBtn = {
    padding: "10px 20px",
    background: "#ff4d4f",
    border: "none",
    color: "white",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  };

  const button = {
    marginTop: "10px",
    width: "100%",
    padding: "12px",
    background: "#4f46e5",
    border: "none",
    color: "white",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  const purchaseBtn = {
    padding: "14px 28px",
    background: "green",
    border: "none",
    color: "white",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "20px",
  };

  const listItem = {
    background: "#f8f8f8",
    padding: "15px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #e2e2e2",
  };

  const statusBadge = (converted) => ({
    padding: "6px 12px",
    borderRadius: "20px",
    fontWeight: "bold",
    fontSize: "14px",
    background: converted ? "#d4edda" : "#fff3cd",
    color: converted ? "#155724" : "#856404",
  });

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/referral/dashboard");
      setData(res.data);
    } catch (err) {
      console.error(err);
      alert("Could not load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const copyReferral = () => {
    const link = `${window.location.origin}/register?r=${data.referralCode}`;
    navigator.clipboard.writeText(link);
    alert("Referral link copied!");
  };

  const simulatePurchase = async () => {
    try {
      const res = await API.post("/purchase/buy");
      alert(res.data.message);
      fetchDashboard();
    } catch (err) {
      alert(err.response?.data?.message || "Purchase failed");
    }
  };

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: "150px", fontSize: "22px" }}>
        Loading Dashboard...
      </div>
    );

  return (
    <div style={pageStyle}>
      <div style={container}>
        {/* Header */}
        <div style={header}>
          <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>
            Welcome, {user?.name || "User"}
          </h1>

          <button style={logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>

        {/* Stat Cards */}
        <div style={grid}>
          <div style={card}>
            <div style={{ fontSize: "14px", color: "#555" }}>Referral Code</div>
            <div style={{ fontSize: "28px", fontWeight: "bold", color: "#4f46e5" }}>
              {data.referralCode}
            </div>

            <button style={button} onClick={copyReferral}>
              Copy Referral Link
            </button>
          </div>

          <div style={card}>
            <div style={{ fontSize: "14px", color: "#555" }}>Total Referred Users</div>
            <div style={{ fontSize: "36px", fontWeight: "bold", color: "#2563eb" }}>
              {data.totalReferred}
            </div>
          </div>

          <div style={card}>
            <div style={{ fontSize: "14px", color: "#555" }}>Converted Users</div>
            <div style={{ fontSize: "36px", fontWeight: "bold", color: "green" }}>
              {data.converted}
            </div>
          </div>
        </div>

        {/* Credits */}
        <div style={{ ...card, marginTop: "25px" }}>
          <div style={{ fontSize: "14px", color: "#555" }}>Total Credits Earned</div>
          <div style={{ fontSize: "48px", fontWeight: "bold", color: "#7c3aed" }}>
            {data.credits}
          </div>
        </div>

        {/* Purchase Button */}
        <button style={purchaseBtn} onClick={simulatePurchase}>
          Simulate Purchase
        </button>

        {/* Users List */}
        <div style={{ ...card, marginTop: "30px" }}>
          <h3 style={{ fontSize: "22px", marginBottom: "15px" }}>Referred Users</h3>
          <div style={{ display: "grid", gap: "12px" }}>
            {data.referredUsers.map((u) => (
              <div key={u._id} style={listItem}>
                <div>{u.email}</div>
                <div style={statusBadge(u.hasConverted)}>
                  {u.hasConverted ? "Converted" : "Pending"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
