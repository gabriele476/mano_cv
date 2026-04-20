function Navbar({ setPage }) {
    return (
      <nav className="navbar">
        <h2>Mano CV</h2>
        <div>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>
    );
  }
  
  export default Navbar;