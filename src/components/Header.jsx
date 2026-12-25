
import { useState, useEffect } from "react";
import { Menu, X, Code2, ArrowRight } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [secaoAtiva, setSecaoAtiva] = useState("inicio");

  const links = [
    { nome: "Início", link: "#inicio" },
    { nome: "Sobre", link: "#sobre" },
    { nome: "Serviços", link: "#servicos" },
    { nome: "Sistemas", link: "#sistemas" },
    { nome: "Portfólio", link: "#portfolio" },
    { nome: "Contato", link: "#contato" },
  ];

  function navegar(link) {
    setMenuOpen(false);

    const elemento = document.querySelector(link);

    if (elemento) {
      const alturaHeader =
        document.querySelector(".header")?.offsetHeight || 0;

      const posicao =
        elemento.getBoundingClientRect().top +
        window.scrollY -
        alturaHeader;

      window.scrollTo({
        top: posicao,
        behavior: "smooth",
      });
    }
  }

  useEffect(() => {
    function atualizarSecao() {
      const alturaHeader =
        document.querySelector(".header")?.offsetHeight || 0;

      const secoes = [
        "inicio",
        "sobre",
        "servicos",
        "sistemas",
        "portfolio",
        "orcamento",
        "contato",
      ];

      let atual = "inicio";

      secoes.forEach((id) => {
        const elemento = document.getElementById(id);

        if (elemento) {
          const topo = elemento.getBoundingClientRect().top;

          if (topo <= alturaHeader + 100) {
            atual = id;
          }
        }
      });

      setSecaoAtiva(atual);
    }

    window.addEventListener("scroll", atualizarSecao, {
      passive: true,
    });

    atualizarSecao();

    return () => {
      window.removeEventListener("scroll", atualizarSecao);
    };
  }, []);

  return (
    <header className="header">
      <a
        href="#inicio"
        className="logo"
        onClick={(e) => {
          e.preventDefault();
          navegar("#inicio");
        }}
      >
        <span className="logo-icon">
          <Code2 size={27} />
        </span>

        <span>
          MANUEL <strong>TECH</strong>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="menu-principal"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav
        id="menu-principal"
        className={menuOpen ? "nav active" : "nav"}
      >
        {links.map((item) => {
          const id = item.link.replace("#", "");

          return (
            <a
              key={item.nome}
              href={item.link}
              className={secaoAtiva === id ? "nav-link ativo" : "nav-link"}
              aria-current={secaoAtiva === id ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                navegar(item.link);
              }}
            >
              {item.nome}
            </a>
          );
        })}

        <a
          href="#orcamento"
          className="nav-button"
          onClick={(e) => {
            e.preventDefault();
            navegar("#orcamento");
          }}
        >
          Solicitar orçamento <ArrowRight size={16} />
        </a>
      </nav>
    </header>
  );
}
