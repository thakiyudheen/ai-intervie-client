"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Vapi from "@vapi-ai/web";

interface IVapiSetupProps {
  prompt: string;
}

export const useVapiInterview = (props: IVapiSetupProps) => {
  const { prompt } = props;

  // ⭐ Conversation log
  const [conversation, setConversation] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([]);

  // Create Vapi client ONCE only
  const [client] = useState(() => {
    const apiKey = process.env.NEXT_PUBLIC_VAPI_API_KEY;
    if (!apiKey) {
      console.error("VAPI API KEY IS MISSING! Check your .env file");
    }
    return new Vapi(apiKey!);
  });

  const [callActive, setCallActive] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const listenersSetup = useRef(false);

  // Setup event listeners once
  useEffect(() => {
    if (listenersSetup.current) return;
    listenersSetup.current = true;

    client.on("call-start", () => {
      console.log("✅ Interview call started");
      setCallActive(true);
      setListening(true);

      // Reset conversation at start
      setConversation([]);
    });

    client.on("call-end", () => {
      console.log("✅ Interview call ended");
      setCallActive(false);
      setListening(false);
    });

    client.on("speech-start", () => {
      console.log("🎤 User started speaking");
    });

    client.on("speech-end", () => {
      console.log("🎤 User stopped speaking");
    });

    client.on("message", (message) => {
      console.log("📝 Message received:", message);

      // USER TALK
      if (message.type === "transcript") {
        if (message.transcriptType === "final") {
          setTranscript((prev) => prev + " " + message.transcript);

          // ⭐ Save user message
          setConversation((prev) => [
            ...prev,
            { role: "user", text: message.transcript },
          ]);
        }
      }

      // AI RESPONSE
      if (message.type === "response.created") {
        if (message.response?.outputText) {
          setConversation((prev) => [
            ...prev,
            { role: "assistant", text: message.response.outputText },
          ]);
        }
      }
    });

    client.on("error", (error) => {
      console.error("❌ Vapi error:", error);

      if (error?.error?.message) {
        alert(`Vapi Error: ${error.error.message}`);
      } else if (error?.message) {
        alert(`Error: ${error.message}`);
      } else {
        alert("An error occurred with Vapi. Check console for details.");
      }

      setCallActive(false);
      setListening(false);
      setLoading(false);
    });

    // Cleanup on unmount
    return () => {
      try {
        if (callActive) {
          client.stop();
        }
        client.removeAllListeners();
      } catch (e) {
        console.error("Cleanup error:", e);
      }
    };
  }, [client]);

  const startSpeaking = useCallback(async () => {
    if (callActive) {
      console.log("⚠️ Call already active");
      return;
    }

    if (!process.env.NEXT_PUBLIC_VAPI_API_KEY) {
      alert("Vapi API key is missing!");
      return;
    }

    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err)  {
      console.log(err);
      
      alert("Microphone permission denied.");
      return;
    }

    try {
      console.log("🚀 Starting Vapi call...");
      setTranscript("");
      setLoading(true);

      setConversation([]);

      await client.start({
        name: "Interview Assistant",
        firstMessage: "Hello! Let's begin your interview.",
        model: {
          provider: "openai",
          model: "gpt-4o",
          temperature: 0.3,
          messages: [
            {
              role: "system",
              content: prompt,
            },
          ],
        },
        voice: {
          provider: "11labs",
          voiceId: "21m00Tcm4TlvDq8ikWAM",
        },
      });

      setLoading(false);
    } catch (error) {
      console.error("❌ Failed to start call:", error);
      setLoading(false);
      setListening(false);
      setCallActive(false);
    }
  }, [client, prompt, callActive]);

  const stopSpeaking = useCallback(() => {
    if (!callActive) {
      console.log("⚠️ No active call to stop");
      return;
    }

    try {
      console.log("🛑 Stopping call...");
      client.stop();
      setListening(false);
      setCallActive(false);
    } catch (error) {
      console.error("❌ Failed to stop call:", error);
    }
  }, [client, callActive]);

  return {
    startSpeaking,
    stopSpeaking,
    listening,
    transcript,
    loading,
    callActive,

    // ⭐ conversation returned
    conversation,
  };
};
