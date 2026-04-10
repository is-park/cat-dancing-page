export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1>🐱 댄싱 캣</h1>
        <p>고양이와 함께 춤을!</p>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>Made with ❤️ and React</p>
      </footer>
    </div>
  );
}
