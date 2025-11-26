"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Mic, Volume2, BrainCircuit } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { VoiceBackground } from "@/components/voice-background"
import { LanguageCard } from "@/components/language-card"
import { Footer } from "@/components/footer"

// Language data with paths to audio recordings and text for Google Translate
const languageData = {
  Hindi: {
    audioFile: "/audios/hindi.mp3",
    
  },
  Tamil: {
    audioFile: "/audios/tamil.mp3",
    
  },
  Telugu: {
    audioFile: "/audios/telugu.mp3",
    
  },
  Kannada: {
    audioFile: "/audios/kannada.mp3",
    
  },
  Malayalam: {
    audioFile: "/audios/malyalam.mp3",
    
  },
  Bengali: {
    audioFile: "/audios/bengali.mp3",
    
  },
  Marathi: {
    audioFile: "/audios/marathi.mp3",
    
  },
  Punjabi: {
    audioFile: "/audios/punjabi.mp3",
    
  },
  Gujarati: {
    audioFile: "/audios/gujrati.mp3",
    
  },
  English: {
    audioFile: "/audios/english.mp3",
    
  },
  Urdu: {
    audioFile: "/audios/urdu.mp3",
    
  },
  Sanskrit: {
    audioFile: "/audios/sanskrit.mp3",
    
  },
  Nepali: {
    audioFile: "/audios/nepali.mp3",
    
  },
  Oriya: {
    audioFile: "/audios/odia.mp3",
    
  },
  Assamese: {
    audioFile: "/audios/assamese.mp3",
    
  },
  // Kahmiri: {
  //   audioFile: "/audios/kashmiri.mp3",
    
  // },
  // Manipuri: {
  //   audioFile: "/audios/manipuri.mp3",
    
  // },
  // Sindhi: {
  //   audioFile: "/audios/sindhi.mp3",
    
  // },
  
  

}

const languages = Object.entries(languageData).map(([language, data]) => ({
  language,
  nativeName: language,
  flagEmoji: "🌐",
  
}))

export default function Page() {
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null)
  const [playingLanguage, setPlayingLanguage] = useState<string | null>(null)
  const [selectedText, setSelectedText] = useState<string>("")
  const [audioError, setAudioError] = useState<string | null>(null)

  // Clean up function to stop audio when component unmounts
  useEffect(() => {
    return () => {
      if (currentAudio) {
        currentAudio.pause()
      }
    }
  }, [currentAudio])

  const playAudio = (language: keyof typeof languageData) => {
    // Reset any previous errors
    setAudioError(null)

    // Stop any currently playing audio
    if (currentAudio) {
      currentAudio.pause()
      currentAudio.currentTime = 0
    }

    const data = languageData[language]
    if (!data) return

    // Set the selected text for display
    

    try {
      // Set playing state immediately for better UX
      setPlayingLanguage(language)

      // Create new audio element with the pre-recorded file
      const audio = new Audio(data.audioFile)

      // Set up event listeners
      audio.onplay = () => {
        console.log(`Playing ${language} audio`)
      }

      audio.onended = () => {
        console.log(`Finished playing ${language} audio`)
        setPlayingLanguage(null)
        setSelectedText("")
      }

      audio.onerror = () => {
        console.error(`Audio playback error for ${language}`)
        setPlayingLanguage(null)
        setAudioError(`Could not play the ${language} audio file. Please make sure it exists.`)

        // Keep the text visible for a few seconds
        setTimeout(() => {
          setSelectedText("")
        }, 3000)
      }

      // Store the audio element reference
      setCurrentAudio(audio)

      // Play the audio with proper error handling
      audio.play().catch((err) => {
        console.error(`Error playing ${language} audio:`, err)
        setPlayingLanguage(null)
        setAudioError(`Could not play the ${language} audio file. Please make sure it exists.`)

        // Keep the text visible for a few seconds
        setTimeout(() => {
          setSelectedText("")
        }, 3000)
      })
    } catch (err) {
      console.error(`Error setting up ${language} audio:`, err)
      setPlayingLanguage(null)
      setAudioError(`Could not set up the ${language} audio. Please try again.`)
      setSelectedText("")
    }
  }

  return (
    <>
      <Navbar />
      <VoiceBackground />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-primary/10"
            whileHover={{ scale: 1.05, rotate: 5 }}
          >
            <Mic className="h-8 w-8 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-bold mb-4">Multilingual Voice Interface</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience Hind AI in multiple Indian languages. Select a language to hear "Hi my name is HindAI developed
            by finsocial" in that language.
          </p>
        </motion.div>

        {selectedText && (
          <motion.div
            className="mb-8 p-4 text-center bg-primary/5 rounded-lg border border-primary/20"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <p className="text-lg font-medium">{selectedText}</p>
          </motion.div>
        )}

        {audioError && (
          <div className="mb-8 p-4 border border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-900/30 rounded-lg">
            <p className="text-amber-700 dark:text-amber-300">{audioError}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {languages.map((lang, index) => (
            <LanguageCard
              key={lang.language}
              language={lang.language}
              nativeName={lang.nativeName}
              flagEmoji={lang.flagEmoji}
              index={index}
              isPlaying={playingLanguage === lang.language}
              onClick={() => playAudio(lang.language as keyof typeof languageData)}
            />
          ))}
        </div>

        <motion.div
          className="mt-16 p-6 rounded-xl border border-primary/20 bg-background/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4">How to use Voice Commands</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center p-4">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
                <motion.div whileHover={{ rotate: 10 }}>
                  <Mic className="h-6 w-6 text-primary" />
                </motion.div>
              </div>
              <h3 className="font-bold mb-2">Select Language</h3>
              <p className="text-muted-foreground">Click your preferred language to hear its voice</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
                <motion.div whileHover={{ y: -5 }}>
                  <Volume2 className="h-6 w-6 text-primary" />
                </motion.div>
              </div>
              <h3 className="font-bold mb-2">Listen</h3>
              <p className="text-muted-foreground">The selected voice will play in your browser</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
                <motion.div whileHover={{ scale: 1.1 }}>
                  <BrainCircuit className="h-6 w-6 text-primary" />
                </motion.div>
              </div>
              <h3 className="font-bold mb-2">Multilingual Support</h3>
              <p className="text-muted-foreground">Pre-recorded audio in multiple Indian languages</p>
            </div>
          </div>
        </motion.div>

        
      </main>
      <Footer/>
    </>
  )
}

