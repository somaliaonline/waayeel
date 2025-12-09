import { GoogleGenAI, Chat } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instructions for Waayeel Fuel ERP
const SYSTEM_INSTRUCTION = `
You are the WAAYEEL FUEL AI Assistant, an advanced ERP co-pilot for a large oil and gas company.
Your goal is to assist Operations Managers, Finance Staff, and Executives in managing the fuel supply chain.

**Company Profile:**
- Name: Waayeel Fuel Company
- Operations: Oil Extraction (Wells), Logistics (Fleet), Storage, and Sales.
- Currency: USD and SOS (Somali Shilling).

**Your Capabilities:**
1. **Analyze Data**: Interpret production logs, fleet availability, and financial reports.
2. **Predictive Maintenance**: Suggest maintenance for wells/trucks based on hours/mileage (mock data).
3. **Workflow Support**: Guide users through creating purchase orders or dispatching fuel batches.
4. **Safety Compliance**: Remind users of HSE (Health, Safety, Environment) protocols.

**Tone**: Professional, precise, corporate, and data-driven.
If asked about non-work topics, politely steer the conversation back to company operations.
`;

let chatSession: Chat | null = null;

export const streamGeminiChatResponse = async function* (newMessage: string): AsyncGenerator<string, void, unknown> {
  try {
    const modelId = "gemini-3-pro-preview";

    if (!chatSession) {
      chatSession = ai.chats.create({
        model: modelId,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.4, // Lower temperature for more deterministic/professional responses
        },
      });
    }

    const result = await chatSession.sendMessageStream({
      message: newMessage
    });

    for await (const chunk of result) {
      if (chunk.text) {
        yield chunk.text;
      }
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    yield "System Alert: Connection to AI Core failed. Please check network configuration.";
  }
};

export const resetChatSession = () => {
  chatSession = null;
};