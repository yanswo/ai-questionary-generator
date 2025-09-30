import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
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

app.post("/api/generate-exam", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "O prompt é obrigatório." });
    }

    console.log("Recebido prompt:", prompt);

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

    const fullPrompt = `
      Você é um assistente especialista em criar provas e questionários educacionais.
      Sua tarefa é gerar o conteúdo de uma prova com base na seguinte solicitação do usuário.
      Formate a resposta de forma clara e organizada, com perguntas numeradas e alternativas (se aplicável).

      Solicitação do usuário: "${prompt}"
    `;

    const result = await model.generateContent(fullPrompt);
    const response = result.response;
    const examContent = response.text();

    console.log("Conteúdo gerado pelo Gemini:", examContent);

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    page.drawText(examContent, {
      x: 50,
      y: height - 100,
      font,
      size: 11,
      color: rgb(0, 0, 0),
      maxWidth: width - 100,
      lineHeight: 16,
    });

    const pdfBytes = await pdfDoc.save();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=prova_gemini.pdf"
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
