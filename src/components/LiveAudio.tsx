import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { Mic, MicOff, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ESTEBAN_SYSTEM_INSTRUCTION } from '../constants';

interface LiveAudioProps {
  onTranscript?: (text: string, isUser: boolean) => void;
}

export const LiveAudio: React.FC<LiveAudioProps> = ({ onTranscript }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isInterrupted, setIsInterrupted] = useState(false);
  
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const audioQueueRef = useRef<Float32Array[]>([]);
  const isPlayingRef = useRef(false);

  const startConnection = async () => {
    if (isConnecting) return;
    setIsConnecting(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const sessionPromise = ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-12-2025",
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsConnecting(false);
            startMic();
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data) {
              const base64Audio = message.serverContent.modelTurn.parts[0].inlineData.data;
              const audioData = base64ToFloat32(base64Audio);
              audioQueueRef.current.push(audioData);
              if (!isPlayingRef.current) {
                playNextInQueue();
              }
            }

            if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
              onTranscript?.(message.serverContent.modelTurn.parts[0].text, false);
            }

            if (message.serverContent?.interrupted) {
              stopPlayback();
              setIsInterrupted(true);
              setTimeout(() => setIsInterrupted(false), 1000);
            }
          },
          onclose: () => {
            setIsConnected(false);
            setIsConnecting(false);
            stopMic();
          },
          onerror: (error) => {
            console.error("Live API Error:", error);
            setIsConnecting(false);
            setIsConnected(false);
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: ESTEBAN_SYSTEM_INSTRUCTION,
        },
      });

      sessionRef.current = await sessionPromise;
    } catch (error) {
      console.error("Failed to connect:", error);
      setIsConnecting(false);
    }
  };

  const stopConnection = () => {
    sessionRef.current?.close();
    setIsConnected(false);
    stopMic();
    stopPlayback();
  };

  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const source = audioContextRef.current.createMediaStreamSource(stream);
      processorRef.current = audioContextRef.current.createScriptProcessor(4096, 1, 1);

      processorRef.current.onaudioprocess = (e) => {
        if (isMuted) return;
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = float32ToInt16(inputData);
        const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
        
        sessionRef.current?.sendRealtimeInput({
          audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
        });
      };

      source.connect(processorRef.current);
      processorRef.current.connect(audioContextRef.current.destination);
    } catch (error) {
      console.error("Mic error:", error);
    }
  };

  const stopMic = () => {
    processorRef.current?.disconnect();
    audioContextRef.current?.close();
    processorRef.current = null;
    audioContextRef.current = null;
  };

  const playNextInQueue = async () => {
    if (audioQueueRef.current.length === 0 || !audioContextRef.current) {
      isPlayingRef.current = false;
      return;
    }

    isPlayingRef.current = true;
    const audioData = audioQueueRef.current.shift()!;
    const buffer = audioContextRef.current.createBuffer(1, audioData.length, 24000);
    buffer.getChannelData(0).set(audioData);

    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContextRef.current.destination);
    source.onended = () => playNextInQueue();
    sourceRef.current = source;
    source.start();
  };

  const stopPlayback = () => {
    sourceRef.current?.stop();
    audioQueueRef.current = [];
    isPlayingRef.current = false;
  };

  const float32ToInt16 = (buffer: Float32Array) => {
    const l = buffer.length;
    const buf = new Int16Array(l);
    for (let i = 0; i < l; i++) {
      buf[i] = Math.min(1, buffer[i]) * 0x7FFF;
    }
    return buf;
  };

  const base64ToFloat32 = (base64: string) => {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const int16 = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) {
      float32[i] = int16[i] / 0x7FFF;
    }
    return float32;
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl">
      <div className="relative">
        <motion.div
          animate={isConnected ? { scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          className={`w-24 h-24 rounded-full flex items-center justify-center ${
            isConnected ? 'bg-orange-500/20 text-orange-500' : 'bg-zinc-800 text-zinc-500'
          }`}
        >
          {isConnecting ? (
            <Loader2 className="w-10 h-10 animate-spin" />
          ) : isConnected ? (
            <Volume2 className="w-10 h-10" />
          ) : (
            <Mic className="w-10 h-10" />
          )}
        </motion.div>
        
        {isInterrupted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-tighter"
          >
            Interrupted
          </motion.div>
        )}
      </div>

      <div className="flex flex-col items-center gap-1">
        <h3 className="text-white font-medium tracking-tight">
          {isConnected ? "Esteban is listening..." : "Talk to Esteban"}
        </h3>
        <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono">
          {isConnected ? "Live Voice Session" : "Click to start conversation"}
        </p>
      </div>

      <div className="flex gap-3 mt-2">
        <button
          onClick={isConnected ? stopConnection : startConnection}
          disabled={isConnecting}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            isConnected 
              ? 'bg-zinc-800 text-white hover:bg-zinc-700' 
              : 'bg-orange-500 text-black hover:bg-orange-400'
          }`}
        >
          {isConnected ? "End Call" : "Start Call"}
        </button>
        
        {isConnected && (
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
        )}
      </div>
      
      {isConnected && (
        <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden mt-4">
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-1/2 h-full bg-orange-500/50 blur-sm"
          />
        </div>
      )}
    </div>
  );
};
