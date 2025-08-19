import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Button } from "@/components/ui/button.jsx";
import { Textarea } from "@/components/ui/textarea.jsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.jsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";
import { ThemeProvider } from "next-themes";
import { ThemeToggle } from "@/components/ThemeToggle.jsx";
import { SettingsPanel } from "@/components/SettingsPanel.jsx";
import {
  Sparkles,
  Brain,
  GraduationCap,
  User,
  Baby,
  AlertCircle,
} from "lucide-react";
import { generateExplanations } from "@/services/api.js";
import "./App.css";

const inputSchema = z.object({
  text: z
    .string()
    .min(10, { message: "Input must be at least 10 characters long" })
    .max(5000, { message: "Input must be less than 5000 characters" })
    .refine((text) => text.trim().length > 0, {
      message: "Input cannot be just whitespace",
    }),
});

function App() {
  const [inputText, setInputText] = useState("");
  const [explanations, setExplanations] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeLevel, setActiveLevel] = useState("beginner");
  const [error, setError] = useState(null);
  const [validationError, setValidationError] = useState(null);

  const levels = [
    { id: "kid", label: "Kid (5yo)", icon: Baby, color: "text-pink-500" },
    { id: "beginner", label: "Beginner", icon: User, color: "text-blue-500" },
    {
      id: "student",
      label: "Student",
      icon: GraduationCap,
      color: "text-green-500",
    },
    { id: "pro", label: "Pro", icon: Brain, color: "text-purple-500" },
  ];

  const validateInput = () => {
    try {
      inputSchema.parse({ text: inputText });
      setValidationError(null);
      return true;
    } catch (err) {
      if (err instanceof z.ZodError) {
        setValidationError(err.errors[0].message);
      }
      return false;
    }
  };

  const handleExplain = async () => {
    console.log("validationError", validationError);
    if (!validateInput()) return;

    setIsLoading(true);
    setError(null);
    setExplanations(null);

    try {
      const result = await generateExplanations(inputText);
      setExplanations(result);
    } catch (err) {
      console.error("Error generating explanations:", err);
      setError(
        err.message || "Failed to generate explanations. Please try again."
      );

      // Fallback to demo explanations if API fails
      setExplanations({
        kid: "This is like when you have a really hard puzzle and someone helps you understand each piece! (Demo mode - please configure your API key in settings)",
        beginner:
          "This concept can be broken down into simple terms that anyone can understand... (Demo mode - please configure your API key in settings)",
        student:
          "From an academic perspective, this involves several key principles and methodologies... (Demo mode - please configure your API key in settings)",
        pro: "The technical implementation requires deep understanding of the underlying architecture and advanced concepts... (Demo mode - please configure your API key in settings)",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"
            animate={{
              y: [0, 20, 0],
              x: [0, -10, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/4 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl"
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </div>

        {/* Header */}
        <header className="relative z-10 p-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-2xl font-bold text-white">Explainify</h1>
          </motion.div>

          <div className="flex items-center gap-4">
            <SettingsPanel />
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content */}
        <main className="relative z-10 container mx-auto px-6 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h2 className="text-5xl font-bold text-white mb-4">
                Explain Anything at Any Level
              </h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Paste anything confusing → Get it explained at multiple levels
                instantly
              </p>
            </motion.div>

            {/* Main Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{
                y: -5,
                transition: { duration: 0.3 },
              }}
            >
              <Card className="glass-card border-0 shadow-2xl hover:shadow-3xl transition-all duration-300">
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-semibold">
                    What would you like explained?
                  </CardTitle>
                  <CardDescription className="text-base">
                    Paste any article, legal text, code, or complex content
                    below
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Input Area */}
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Paste your text here... (articles, legal documents, code, scientific papers, etc.)"
                      value={inputText}
                      name="inputText"
                      onChange={(e) => {
                        setInputText(e.target.value);
                        // Clear validation error when user types
                        if (validationError) setValidationError(null);
                      }}
                      className={`min-h-[120px] resize-none text-base glass border-white/20 focus:border-white/40 ${
                        validationError ? "border-red-500/50" : ""
                      }`}
                      rows={5}
                    />
                    {validationError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-red-400 flex items-center gap-1"
                      >
                        <AlertCircle className="w-4 h-4" />
                        <span>{validationError}</span>
                      </motion.div>
                    )}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        onClick={handleExplain}
                        disabled={
                          !inputText.trim() || isLoading || validationError
                        }
                        className={`${
                          !inputText.trim() || isLoading || validationError
                            ? "cursor-not-allowed"
                            : "cursor-pointer"
                        } w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border-0 btn-hover-lift`}
                      >
                        {isLoading ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                        ) : (
                          <>
                            <motion.div
                              animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 10, -10, 0],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            >
                              <Sparkles className="w-5 h-5 mr-2" />
                            </motion.div>
                            Explain
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </div>

                  {/* Error Display */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center gap-2"
                    >
                      <AlertCircle className="w-5 h-5 text-red-400" />
                      <p className="text-red-200">{error}</p>
                    </motion.div>
                  )}

                  {/* Results */}
                  {explanations && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <Tabs
                        value={activeLevel}
                        onValueChange={setActiveLevel}
                        className="w-full"
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                        >
                          <TabsList className="grid w-full grid-cols-4 glass border-white/20">
                            {levels.map((level, index) => {
                              const Icon = level.icon;
                              return (
                                <motion.div
                                  key={level.id}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.1 + index * 0.1 }}
                                  whileHover={{ y: -2 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <TabsTrigger
                                    value={level.id}
                                    className="flex items-center gap-2 data-[state=active]:bg-white/20 tab-hover w-full"
                                  >
                                    <Icon
                                      className={`w-4 h-4 ${level.color}`}
                                    />
                                    <span className="hidden sm:inline">
                                      {level.label}
                                    </span>
                                    <span className="sm:hidden">
                                      {level.label.split(" ")[0]}
                                    </span>
                                  </TabsTrigger>
                                </motion.div>
                              );
                            })}
                          </TabsList>
                        </motion.div>

                        {levels.map((level) => (
                          <TabsContent
                            key={level.id}
                            value={level.id}
                            className="mt-4"
                          >
                            <motion.div
                              initial={{ opacity: 0, x: 20, scale: 0.95 }}
                              animate={{ opacity: 1, x: 0, scale: 1 }}
                              exit={{ opacity: 0, x: -20, scale: 0.95 }}
                              transition={{
                                duration: 0.4,
                                type: "spring",
                                stiffness: 100,
                                damping: 15,
                              }}
                              whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.2 },
                              }}
                            >
                              <Card className="glass-enhanced border-white/20 hover:border-white/30 transition-all duration-300">
                                <CardContent className="p-6">
                                  <motion.div
                                    className="flex items-center gap-2 mb-3"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                  >
                                    <motion.div
                                      animate={{
                                        scale: [1, 1.1, 1],
                                        rotate: [0, 5, -5, 0],
                                      }}
                                      transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: Math.random() * 2,
                                      }}
                                    >
                                      <level.icon
                                        className={`w-5 h-5 ${level.color}`}
                                      />
                                    </motion.div>
                                    <h3 className="font-semibold text-lg">
                                      {level.label} Explanation
                                    </h3>
                                  </motion.div>
                                  <motion.p
                                    className="text-base leading-relaxed"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                  >
                                    {explanations[level.id]}
                                  </motion.p>
                                </CardContent>
                              </Card>
                            </motion.div>
                          </TabsContent>
                        ))}
                      </Tabs>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* How It Works Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center mt-16"
            >
              <Card className="glass border-white/20 max-w-4xl mx-auto">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-4">How It Works</h3>
                  <p className="text-lg  leading-relaxed">
                    Paste anything confusing → Get it explained at multiple
                    levels instantly. From simple explanations a 5-year-old can
                    understand to professional-level analysis.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
