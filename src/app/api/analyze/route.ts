import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  COUNCIL_SYSTEM_PROMPT,
  MESSENGER_SYSTEM_PROMPT,
  SYNTHESIS_SYSTEM_PROMPT,
} from "../../../lib/agents/prompts";

function cleanAndParseJSON(text: string) {
  try {
    return JSON.parse(text);
  } catch (e) {
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1) {
      const jsonStr = text.substring(firstBrace, lastBrace + 1);
      return JSON.parse(jsonStr);
    }
    throw e;
  }
}

async function callLLM(
  provider: "groq" | "gemini" | "openai",
  apiKey: string,
  systemPrompt: string,
  userPrompt: string,
  jsonMode: boolean
): Promise<string> {
  if (!apiKey) {
    throw new Error(`API Key for provider '${provider}' is not set.`);
  }

  if (provider === "groq") {
    const groq = new Groq({ apiKey });
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.1,
      response_format: jsonMode ? { type: "json_object" } : undefined,
    });
    return response.choices[0]?.message?.content || "";
  } else if (provider === "openai") {
    const openai = new OpenAI({ apiKey });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.1,
      response_format: jsonMode ? { type: "json_object" } : undefined,
    });
    return response.choices[0]?.message?.content || "";
  } else if (provider === "gemini") {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemPrompt,
      generationConfig: {
        responseMimeType: jsonMode ? "application/json" : undefined,
        temperature: 0.1,
      },
    });
    const result = await model.generateContent(userPrompt);
    return result.response.text();
  }

  throw new Error(`Unsupported provider: ${provider}`);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, evidenceVault, axes, bhavnathState, apiKeys } = body;

    // 1. Resolve active provider and API key
    const provider = apiKeys?.provider || "groq";
    let apiKey = "";
    if (provider === "groq") {
      apiKey = process.env.GROQ_API_KEY || "";
    } else if (provider === "gemini") {
      apiKey = process.env.GEMINI_API_KEY || "";
    } else if (provider === "openai") {
      apiKey = process.env.OPENAI_API_KEY || "";
    }

    if (!apiKey) {
      return NextResponse.json(
        {
          error: `API Key for ${provider.toUpperCase()} is missing in server environment variables. Please check your .env.local configuration.`,
        },
        { status: 400 }
      );
    }

    const latestUserResponse = messages[messages.length - 1]?.text || "";

    // 2. Council Turn
    const councilUserPrompt = JSON.stringify({
      conversation: messages.slice(-4),
      previousEvidenceVault: evidenceVault,
      previousAxes: axes,
      latestUserResponse,
    });

    let councilResponseText = "";
    try {
      councilResponseText = await callLLM(
        provider,
        apiKey,
        COUNCIL_SYSTEM_PROMPT,
        councilUserPrompt,
        true
      );
    } catch (err: any) {
      console.error("Council execution error:", err);
      return NextResponse.json(
        { error: `Council Agent failed: ${err.message}` },
        { status: 500 }
      );
    }

    let councilOutput;
    try {
      councilOutput = cleanAndParseJSON(councilResponseText);
    } catch (err: any) {
      console.error("Council JSON Parse failed:", councilResponseText, err);
      return NextResponse.json(
        { error: "Council Agent returned invalid JSON formatting. Please try again." },
        { status: 500 }
      );
    }

    const updatedVault = councilOutput.evidenceVault;
    const updatedAxes = councilOutput.axes;
    const updatedBhavnath = councilOutput.bhavnathState;

    // 3. Completion Check (Confidence >= 60 on ALL 9 axes)
    let isComplete = true;
    for (let i = 1; i <= 9; i++) {
      const axis = updatedAxes[i];
      if (!axis || axis.confidence < 60) {
        isComplete = false;
        break;
      }
    }

    if (isComplete) {
      // 4. Synthesis Turn
      const synthesisUserPrompt = JSON.stringify({
        conversation: messages,
        evidenceVault: updatedVault,
        axes: updatedAxes,
        bhavnathState: updatedBhavnath,
      });

      let synthesisResponseText = "";
      try {
        synthesisResponseText = await callLLM(
          provider,
          apiKey,
          SYNTHESIS_SYSTEM_PROMPT,
          synthesisUserPrompt,
          true
        );
      } catch (err: any) {
        console.error("Synthesis Agent error:", err);
        return NextResponse.json(
          { error: `Synthesis Agent failed: ${err.message}` },
          { status: 500 }
        );
      }

      let synthesisOutput;
      try {
        synthesisOutput = cleanAndParseJSON(synthesisResponseText);
      } catch (err: any) {
        console.error("Synthesis JSON Parse failed:", synthesisResponseText, err);
        return NextResponse.json(
          { error: "Synthesis Agent returned invalid JSON. Please resubmit." },
          { status: 500 }
        );
      }

      return NextResponse.json({
        isComplete: true,
        evidenceVault: updatedVault,
        axes: updatedAxes,
        bhavnathState: updatedBhavnath,
        synthesis: synthesisOutput,
        messages, // return unmodified messages as conversation is done
      });
    } else {
      // 5. Messenger Turn (Ask next question)
      const messengerUserPrompt = JSON.stringify({
        conversation: messages.slice(-4),
        evidenceVault: updatedVault,
        axes: updatedAxes,
      });

      let nextQuestion = "";
      try {
        nextQuestion = await callLLM(
          provider,
          apiKey,
          MESSENGER_SYSTEM_PROMPT,
          messengerUserPrompt,
          false
        );
        nextQuestion = nextQuestion.trim();
      } catch (err: any) {
        console.error("Messenger Agent error:", err);
        return NextResponse.json(
          { error: `Messenger Agent failed: ${err.message}` },
          { status: 500 }
        );
      }

      // Add the next question to the messages array
      const updatedMessages = [
        ...messages,
        {
          id: `messenger-${Date.now()}`,
          sender: "messenger",
          text: nextQuestion,
          timestamp: new Date().toISOString(),
        },
      ];

      return NextResponse.json({
        isComplete: false,
        evidenceVault: updatedVault,
        axes: updatedAxes,
        bhavnathState: updatedBhavnath,
        synthesis: null,
        messages: updatedMessages,
      });
    }
  } catch (err: any) {
    console.error("Endpoint handling error:", err);
    return NextResponse.json(
      { error: `Internal Server Error: ${err.message}` },
      { status: 500 }
    );
  }
}
