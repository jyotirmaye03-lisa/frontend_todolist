function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">
      <h1>TODOMUSE💗</h1>
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "🌞 Day" : "🌙 Night"}
      </button>
    </header>
  );
}

export default Header;
