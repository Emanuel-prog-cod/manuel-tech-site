
import {
  ArrowRight,
  Code2,
  Monitor,
  Smartphone,
  ShoppingCart,
  Utensils,
  Globe,
  Sparkles
} from "lucide-react";

export default function Home() {
  const servicos = [
    {
      icon: <ShoppingCart />,
      titulo: "Sistemas para Lojas",
      descricao: "Desenvolvimento de sistemas comerciais para controlar vendas, estoque, produtos, clientes e gestão financeira."
    },
    {
      icon: <Globe />,
      titulo: "Sites Profissionais",
      descricao: "Criação de sites modernos, responsivos e profissionais para divulgar empresas e conquistar clientes na internet."
    },
    {
      icon: <Smartphone />,
      titulo: "Aplicativos Android",
      descricao: "Desenvolvimento de aplicativos Android personalizados para facilitar serviços e aproximar empresas de seus clientes."
    },
    {
      icon: <Code2 />,
      titulo: "Sistemas Personalizados",
      descricao: "Criação de sistemas sob medida para automatizar processos e atender às necessidades específicas de cada empresa."
    },
    {
      icon: <Utensils />,
      titulo: "Sistemas para Restaurantes",
      descricao: "Soluções digitais para restaurantes, com cardápios digitais, gerenciamento de pedidos e controle de operações."
    },
    {
      icon: <Monitor />,
      titulo: "Soluções Empresariais",
      descricao: "Desenvolvimento de ferramentas digitais para organizar processos, melhorar a produtividade e modernizar empresas."
    }
  ];

  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-background"></div>

        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={16} />
            TECNOLOGIA E INOVAÇÃO
          </span>

          <h1>
            Criação de sites, sistemas e
            <span> aplicativos para empresas.</span>
          </h1>

          <p>
            A MANUEL TECH desenvolve sites profissionais, sistemas comerciais,
            aplicativos Android e soluções digitais personalizadas para empresas
            que desejam modernizar seus negócios, conquistar clientes e crescer.
          </p>

          <div className="hero-buttons">
            <a href="#servicos" className="btn-primary">
              Conheça nossos serviços <ArrowRight size={19} />
            </a>

            <a href="#contato" className="btn-outline">
              Fale conosco
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>100%</strong>
              <span>Personalizado</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Presença digital</span>
            </div>

            <div>
              <strong>∞</strong>
              <span>Possibilidades</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
  <div className="visual-circle">
    <img
      src="/logo-manuel-tech.webp"
      alt="MANUEL TECH - Transformando ideias em soluções digitais"
      className="hero-logo-image"
    />
  </div>

  <div className="floating-card card-one">
    <Code2 />
    <span>Desenvolvimento</span>
  </div>

  <div className="floating-card card-two">
    <Sparkles />
    <span>Inovação digital</span>
  </div>
</div>
      </section>

      <section className="services section" id="servicos">
        <div className="section-heading">
          <span>NOSSAS SOLUÇÕES</span>

          <h2>
            Tecnologia para transformar <span>seu negócio</span>
          </h2>

          <p>
            Desenvolvemos soluções digitais para empresas
            que desejam crescer e inovar.
          </p>
        </div>

        <div className="services-grid">
          {servicos.map((servico, index) => (
            <article className="service-card" key={index}>
              <div className="service-icon">{servico.icon}</div>

              <h3>{servico.titulo}</h3>

              <p>{servico.descricao}</p>

              <a href="#contato">
                Saiba mais <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
