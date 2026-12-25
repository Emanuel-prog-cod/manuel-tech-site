
import {
  Code2,
  Target,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

export default function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="sobre-container">
        <div className="sobre-conteudo">
          <span className="section-tag">QUEM SOMOS</span>

          <h2>
            Tecnologia que transforma
            <strong> ideias em resultados.</strong>
          </h2>

          <p>
            A MANUEL TECH atua no desenvolvimento de sites profissionais,
            sistemas comerciais, aplicativos Android e soluções digitais
            personalizadas. Criamos ferramentas tecnológicas para empresas
            e empreendedores que desejam modernizar seus negócios,
            automatizar processos e ampliar sua presença digital.
          </p>

          <p>
             Nosso objetivo é oferecer desenvolvimento de software com
             qualidade, inovação e foco nas necessidades de cada cliente.
             Trabalhamos para transformar ideias em soluções digitais
             eficientes, funcionais e preparadas para acompanhar o
             crescimento de cada negócio.
          </p>
        </div>

        <div className="sobre-diferenciais">
          <div className="sobre-item">
            <Code2 />
            <div>
              <h3>Desenvolvimento personalizado</h3>
              <p>Soluções criadas conforme a necessidade de cada negócio.</p>
            </div>
          </div>

          <div className="sobre-item">
            <Target />
            <div>
              <h3>Foco em resultados</h3>
              <p>Tecnologia pensada para facilitar processos e gerar valor.</p>
            </div>
          </div>

          <div className="sobre-item">
            <Lightbulb />
            <div>
              <h3>Inovação</h3>
              <p>Ideias modernas transformadas em soluções digitais.</p>
            </div>
          </div>

          <div className="sobre-item">
            <ShieldCheck />
            <div>
              <h3>Compromisso e qualidade</h3>
              <p>Dedicação em cada etapa do desenvolvimento.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
