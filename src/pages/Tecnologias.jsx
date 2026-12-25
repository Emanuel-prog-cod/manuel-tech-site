import {
  Code2,
  Database,
  Globe,
  Smartphone,
  Layers,
  Server,
} from "lucide-react";

const tecnologias = [
  { nome: "React", categoria: "Frontend", icone: Code2 },
  { nome: "Node.js", categoria: "Backend", icone: Server },
  { nome: "JavaScript", categoria: "Linguagem", icone: Code2 },
  { nome: "PostgreSQL", categoria: "Banco de dados", icone: Database },
  { nome: "MongoDB", categoria: "Banco de dados", icone: Database },
  { nome: "React Native", categoria: "Aplicativos", icone: Smartphone },
  { nome: "HTML5", categoria: "Web", icone: Globe },
  { nome: "CSS3", categoria: "Web", icone: Layers },
];

export default function Tecnologias() {
  return (
    <section className="tecnologias" id="sistemas">
      <div className="tecnologias-container">
        <div className="tecnologias-heading">
          <span className="section-tag">TECNOLOGIAS</span>

          <h2>
            Ferramentas para criar
            <strong> grandes soluções.</strong>
          </h2>

          <p>
            Na MANUEL TECH, utilizamos tecnologias modernas como React,
            Node.js, JavaScript, PostgreSQL e MongoDB para desenvolver
            sites profissionais, sistemas comerciais e aplicativos
            Android com foco em desempenho, segurança e qualidade.
          </p>
        </div>

        <div className="tecnologias-grid">
          {tecnologias.map((item) => {
            const Icone = item.icone;

            return (
              <div className="tecnologia-card" key={item.nome}>
                <Icone size={30} />
                <h3>{item.nome}</h3>
                <span>{item.categoria}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}