
import { useState } from "react";
import { jsPDF } from "jspdf";
import {
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  FileText,
} from "lucide-react";

export default function Orcamento() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    servico: "",
    mensagem: "",
  });

  function atualizar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function gerarPDF() {
    const doc = new jsPDF();
    const azul = [0, 145, 255];
    const preto = [10, 18, 32];

    // Cabeçalho
    doc.setFillColor(...preto);
    doc.rect(0, 0, 210, 48, "F");

    doc.setFillColor(...azul);
    doc.roundedRect(15, 12, 24, 24, 4, 4, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("M", 22, 29);

    doc.setFontSize(20);
    doc.text("MANUEL TECH", 47, 23);

    doc.setFontSize(9);
    doc.setTextColor(0, 180, 255);
    doc.text("TECNOLOGIA E SOLUCOES DIGITAIS", 47, 31);

    // Título
    doc.setTextColor(...preto);
    doc.setFontSize(17);
    doc.text("SOLICITACAO DE ORCAMENTO", 15, 65);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 100, 100);

    const numero = Date.now().toString().slice(-8);
    const data = new Date().toLocaleDateString("pt-BR");

    doc.text(`Numero: MT-${numero}`, 15, 75);
    doc.text(`Data: ${data}`, 15, 82);

    // Linha decorativa
    doc.setDrawColor(...azul);
    doc.setLineWidth(1);
    doc.line(15, 90, 195, 90);

    // Dados do cliente
    let y = 103;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...azul);
    doc.text("DADOS DO CLIENTE", 15, y);

    y += 12;

    doc.setFontSize(10);
    doc.setTextColor(...preto);

    const campos = [
      ["Nome", form.nome],
      ["E-mail", form.email],
      ["Telefone", form.telefone],
      ["Servico", form.servico],
    ];

    campos.forEach(([titulo, valor]) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${titulo}:`, 15, y);

      doc.setFont("helvetica", "normal");
      const linhas = doc.splitTextToSize(valor || "-", 135);
      doc.text(linhas, 48, y);
      y += Math.max(8, linhas.length * 6);
    });

    // Descrição
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...azul);
    doc.text("DESCRICAO DO PROJETO", 15, y);

    y += 10;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...preto);

    const descricao = doc.splitTextToSize(form.mensagem, 175);

    descricao.forEach((linha) => {
      if (y > 265) {
        doc.addPage();
        y = 25;
      }
      doc.text(linha, 15, y);
      y += 6;
    });

    // Rodapé
    const paginas = doc.internal.getNumberOfPages();

    for (let i = 1; i <= paginas; i++) {
      doc.setPage(i);
      doc.setDrawColor(...azul);
      doc.line(15, 280, 195, 280);

      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.text("MANUEL TECH | Responsavel: Emanuel", 15, 288);
      doc.text(`Pagina ${i} de ${paginas}`, 195, 288, {
        align: "right",
      });
    }

    const nomeArquivo = `Orcamento_MANUEL_TECH_${numero}.pdf`;

    doc.save(nomeArquivo);

    return nomeArquivo;
  }

  function enviarOrcamento(e) {
    e.preventDefault();

    const nomeArquivo = gerarPDF();

    const texto = `
Ola! Gostaria de solicitar um orcamento para a MANUEL TECH.

Nome: ${form.nome}
E-mail: ${form.email}
Telefone: ${form.telefone}
Servico: ${form.servico}

Detalhes:
${form.mensagem}

Documento gerado: ${nomeArquivo}

Responsavel pela empresa: Emanuel.
    `;

    const url = `https://wa.me/5582981599079?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="orcamento" id="orcamento">
      <div className="orcamento-container">
        <div className="orcamento-info">
          <span className="section-tag">VAMOS CONVERSAR</span>

          <h2>
            Vamos transformar sua ideia em um
            <strong> projeto de sucesso?</strong>
          </h2>

          <p>
            Precisa de um site profissional, sistema comercial,
            aplicativo Android ou uma solução digital personalizada?
            Conte sua ideia para a MANUEL TECH e solicite um orçamento.
            Vamos encontrar a melhor solução tecnológica para seu negócio
          </p>
        </div>

        <form className="orcamento-form" onSubmit={enviarOrcamento}>
          <h3>Solicite um orçamento de desenvolvimento</h3>

          <label>Nome completo</label>
          <div className="input-group">
            <User size={18} />
            <input
              name="nome"
              placeholder="Seu nome"
              value={form.nome}
              onChange={atualizar}
              required
            />
          </div>

          <label>E-mail</label>
          <div className="input-group">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="seu@email.com"
              value={form.email}
              onChange={atualizar}
              required
            />
          </div>

          <label>Telefone / WhatsApp</label>
          <div className="input-group">
            <Phone size={18} />
            <input
              name="telefone"
              placeholder="(00) 00000-0000"
              value={form.telefone}
              onChange={atualizar}
              required
            />
          </div>

          <label>Qual serviço você procura?</label>
          <select
            name="servico"
            value={form.servico}
            onChange={atualizar}
            required
          >
            <option value="">Selecione um serviço</option>
            <option value="Sistema comercial">Sistema comercial</option>
            <option value="Site profissional">Site profissional</option>
            <option value="Aplicativo Android">Aplicativo Android</option>
            <option value="Sistema personalizado">Sistema personalizado</option>
            <option value="Sistema para restaurante">Sistema para restaurante</option>
            <option value="Sistema de atualização de pendrives">Sistema de atualização de pendrives</option>
            <option value="Outro serviço">Outro serviço</option>
          </select>

          <label>Conte sobre seu projeto</label>
          <div className="input-group textarea-group">
            <MessageSquare size={18} />
            <textarea
              name="mensagem"
              placeholder="Descreva o que você precisa..."
              value={form.mensagem}
              onChange={atualizar}
              required
            />
          </div>

          <button type="submit">
            <FileText size={18} />
            Gerar PDF e abrir WhatsApp
            <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
