const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome Admin</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};
const handleLogout = () => {
  localStorage.clear();
  window.location.href = "/";
};
export default Dashboard;
