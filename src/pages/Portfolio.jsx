
import {
  ExternalLink,
  Code2,
  Smartphone,
  ShoppingCart,
  Store,
  BriefcaseBusiness,
} from "lucide-react";

const projetos = [
  {
    nome: "MoedaFlex",
    categoria: "Finanças e Conversão",
    descricao:
    "Sistema de conversão de moedas com consulta de cotações, histórico de operações e aplicativo Android para dispositivos móveis.",
    tecnologias: ["React", "Node.js", "MongoDB", "React Native"],
    icone: Code2,
    cor: "blue",
    status: "Projeto desenvolvido",
  },
  {
    nome: "SistemaComercialPro",
    categoria: "Gestão Empresarial",
    descricao:
    "Sistema de gestão empresarial para controle de vendas, compras, estoque, financeiro, clientes, fornecedores e relatórios comerciais.",
    tecnologias: ["React", "Node.js", "PostgreSQL"],
    icone: BriefcaseBusiness,
    cor: "purple",
    status: "Em desenvolvimento",
  },
  {
    nome: "Lanchonete FastFlex",
    categoria: "Pedidos e Alimentação",
   descricao:
   "Sistema para restaurantes e lanchonetes com cardápio digital, categorias de produtos, carrinho de compras e pedidos integrados ao WhatsApp.",
    tecnologias: ["HTML", "CSS", "JavaScript", "Capacitor"],
    icone: Store,
    cor: "orange",
    status: "Projeto desenvolvido",
  },
  {
    nome: "LN_ATUALIZACOES",
    categoria: "Loja Virtual",
    descricao:
    "Sistema especializado em atualização de pendrives, com serviços de troca de vinhetas, atualização de músicas e organização de conteúdos musicais.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    icone: ShoppingCart,
    cor: "green",
    status: "Projeto desenvolvido",
  },
];

export default function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">
        <div className="portfolio-heading">
          <span className="section-tag">NOSSOS PROJETOS</span>

          <h2>
            Ideias transformadas em
            <strong> soluções digitais</strong>
          </h2>

          <p>
            Conheça alguns projetos desenvolvidos pela MANUEL TECH,
            utilizando tecnologia para resolver problemas e impulsionar negócios.
          </p>
        </div>

        <div className="portfolio-grid">
          {projetos.map((projeto) => {
            const Icone = projeto.icone;

            return (
              <article
                className={`portfolio-card ${projeto.cor}`}
                key={projeto.nome}
              >
                <div className="portfolio-card-top">
                  <div className="portfolio-icon">
                    <Icone size={30} />
                  </div>

                  <span className="portfolio-status">
                    {projeto.status}
                  </span>
                </div>

                <span className="portfolio-category">
                  {projeto.categoria}
                </span>

                <h3>{projeto.nome}</h3>

                <p>{projeto.descricao}</p>

                <div className="portfolio-technologies">
                  {projeto.tecnologias.map((tecnologia) => (
                    <span key={tecnologia}>{tecnologia}</span>
                  ))}
                </div>

                <div className="portfolio-card-footer">
                  <span>MANUEL TECH</span>
                  <ExternalLink size={18} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
