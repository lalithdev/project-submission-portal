import '../styles/components/Header.css';

export const Header = ({ userID, onLogout }) => {
  return (
    <header className="header">
      <div className="header-title">Student Dashboard</div>
      <div className="header-actions">
        <div className="user-info">
          <span className="user-id">ID: {userID}</span>
        </div>
        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};