function Footer({ setActivePage }) {
  return (
    <footer className="footer">
      <div className="footer-links">
        <span onClick={() => setActivePage("home")}>Ana Sayfa</span> |{" "}
        <span onClick={() => setActivePage("about")}>Hakkında</span> |{" "}
        <span onClick={() => setActivePage("baby")}>Bebek</span> |{" "}
        <span onClick={() => setActivePage("child")}>Çocuk</span> |{" "}
        <span onClick={() => setActivePage("mother")}>Anne</span> |{" "}
        <span onClick={() => setActivePage("father")}>Baba</span> |{" "}
        <span onClick={() => setActivePage("faq")}>Sık Sorulanlar</span>

        
      </div>

      <p className="footer-text">© {new Date().getFullYear()} Lullabee. Tüm hakları saklıdır.</p>
      <p className="footer-text">Ebeveynler için güvenli ve anonim çevrimiçi destek</p>
      <p className="footer-text">Bu sitedeki bilgiler tıbbi tavsiye yerine geçmez.</p>
      <p className="footer-text">İletişim: info@lullabee.com</p>
    </footer>
  );
}

export default Footer;