import { Client } from "@gradio/client";
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { message } = await request.json();
    
    const client = await Client.connect("KavyaBansal/KalapkaarChatbot");
    const result = await client.predict("/bot", {
      history: [[message, null]]
    });

    // result.data[0] is the updated [[userMessage, botReply], ...] history;
    // we only want the reply text from the last turn.
    const updatedHistory = result.data[0];
    const botResponse = updatedHistory[updatedHistory.length - 1][1];

    return NextResponse.json({ response: botResponse });
  } catch (error) {
    console.error("Error in chatbot API:", error);
    return NextResponse.json(
      { error: "Failed to connect to the chatbot" },
      { status: 500 }
    );
  }
}
