import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import { PDFDocument, rgb, StandardFonts, PageSizes } from "pdf-lib";
import cors from "cors";

dotenv.config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
  throw new Error("A variável de ambiente GEMINI_API_KEY não foi definida.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const wrapText = (
  text: string,
  width: number,
  font: any,
  size: number
): string[] => {
  const words = text.split(" ");
  let line = "";
  const lines: string[] = [];

  for (const word of words) {
    const testLine = line + (line === "" ? "" : " ") + word;
    const testWidth = font.widthOfTextAtSize(testLine, size);
    if (testWidth > width) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }
  lines.push(line);
  return lines;
};

app.post("/api/generate-exam", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "O prompt é obrigatório." });
    }

    console.log("Recebido prompt:", prompt);

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
    const fullPrompt = `
      Você é um assistente especialista em criar provas. Sua primeira tarefa é identificar o TEMA PRINCIPAL da solicitação do usuário.
      Depois, gere o conteúdo da prova com base na solicitação.
      A sua resposta DEVE ser um objeto JSON, contendo duas chaves: "theme" e "content".

      Exemplo de resposta:
      {
        "theme": "Sistema Solar",
        "content": "1. Qual é o maior planeta do Sistema Solar?\\nA) Terra\\nB) Júpiter\\nC) Marte..."
      }

      Solicitação do usuário: "${prompt}"
    `;

    const result = await model.generateContent(fullPrompt);
    const responseText = result.response
      .text()
      .replace(/```json/g, "")
      .replace(/```/g, "");
    const examData = JSON.parse(responseText);

    const { theme, content } = examData;

    console.log("Tema extraído:", theme);
    console.log("Conteúdo gerado pelo Gemini:", content);

    const pdfDoc = await PDFDocument.create();
    let page = pdfDoc.addPage(PageSizes.A4);
    const { width, height } = page.getSize();

    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const helveticaBoldFont = await pdfDoc.embedFont(
      StandardFonts.HelveticaBold
    );

    let y = height - 50;

    const headerText = `Nome do Aluno: _________________________    Data: ___/___/______    Nota: _______`;
    page.drawText(headerText, {
      x: 50,
      y: y,
      font: helveticaFont,
      size: 11,
      color: rgb(0, 0, 0),
    });
    y -= 40;

    const title = `Avaliação de ${theme}`;
    const titleWidth = helveticaBoldFont.widthOfTextAtSize(title, 18);
    page.drawText(title, {
      x: (width - titleWidth) / 2,
      y: y,
      font: helveticaBoldFont,
      size: 18,
      color: rgb(0, 0, 0),
    });
    y -= 40;

    page.drawLine({
      start: { x: 50, y: y },
      end: { x: width - 50, y: y },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    });
    y -= 30;

    const contentLines = content.split("\n");
    for (const line of contentLines) {
      if (y < 70) {
        page = pdfDoc.addPage(PageSizes.A4);
        y = height - 70;
      }

      const wrappedLines = wrapText(line, width - 100, helveticaFont, 12);
      for (const wrappedLine of wrappedLines) {
        page.drawText(wrappedLine, {
          x: 50,
          y: y,
          font: helveticaFont,
          size: 12,
          color: rgb(0, 0, 0),
          lineHeight: 18,
        });
        y -= 18;
      }
    }

    const pages = pdfDoc.getPages();
    pages.forEach((page, index) => {
      page.drawText(`Página ${index + 1} de ${pages.length}`, {
        x: width / 2 - 30,
        y: 30,
        font: helveticaFont,
        size: 9,
        color: rgb(0.5, 0.5, 0.5),
      });
    });

    const pdfBytes = await pdfDoc.save();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=prova_profissional.pdf"
    );
    res.send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error("Erro ao gerar a prova com o Gemini:", error);
    res.status(500).json({ error: "Falha ao gerar o PDF." });
  }
});

app.listen(port, () => {
  console.log(
    `Backend rodando em http://localhost:${port} e conectado ao Gemini`
  );
});
