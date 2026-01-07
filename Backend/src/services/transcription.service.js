import fs from "fs";
import OpenAI from "openai";

function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing");
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

export async function transcribeAudio(audioPath) {
  const openai = getOpenAIClient();

  const response = await openai.audio.transcriptions.create({
    file: fs.createReadStream(audioPath),
    model: "whisper-1",
    response_format: "verbose_json"
  });

  return response.segments.map(seg => ({
    start: seg.start,
    end: seg.end,
    text: seg.text
  }));
}
