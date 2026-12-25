
export default function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="footer-content">

        <div className="footer-brand">
          <a href="#inicio" className="logo">
            <span className="logo-icon">M</span>
            <span>MANUEL <strong>TECH</strong></span>
          </a>

          <p>
            Transformando ideias em soluções digitais.
            Tecnologia e inovação para impulsionar negócios.
          </p>
        </div>

        <div className="footer-links">
          <h3>Navegação</h3>
          <a href="#inicio">Início</a>
          <a href="#servicos">Serviços</a>
          <a href="#sistemas">Sistemas</a>
          <a href="#portfolio">Portfólio</a>
        </div>

        <div className="footer-links">
          <h3>Contato</h3>
          <p>
            Entre em contato para solicitar um orçamento.
          </p>
          <a href="#orcamento">Solicitar orçamento</a>
        </div>

        <div className="footer-social">
          <h3>Redes sociais</h3>
          <div className="social-icons">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="WhatsApp">WA</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Manuel Tech.
          Todos os direitos reservados.
        </p>

        <a href="#inicio" aria-label="Voltar ao início">↑</a>
      </div>
    </footer>
  );
}
