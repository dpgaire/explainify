import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Settings, Key, Brain, Palette, Save, Eye, EyeOff } from 'lucide-react'
import { saveApiConfig, getApiConfig, getAvailableModels } from '@/services/api.js'

export function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [config, setConfig] = useState({
    provider: 'openrouter',
    apiKey: '',
    model: 'anthropic/claude-3.5-sonnet',
    defaultLevel: 'beginner'
  })
  const [showApiKey, setShowApiKey] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // Load config from localStorage on mount
  useEffect(() => {
    setConfig(getApiConfig())
  }, [])

  const providers = [
    { id: 'openrouter', name: 'OpenRouter', description: 'Access multiple AI models through one API' },
    { id: 'openai', name: 'OpenAI', description: 'GPT-4 and GPT-3.5 models' },
    { id: 'claude', name: 'Anthropic Claude', description: 'Claude 3 family models' },
    { id: 'gemini', name: 'Google Gemini', description: 'Gemini Pro models' }
  ]

  const levels = [
    { id: 'kid', name: 'Kid (5yo)', description: 'Simple explanations for children' },
    { id: 'beginner', name: 'Beginner', description: 'Easy to understand for everyone' },
    { id: 'student', name: 'Student', description: 'Academic level explanations' },
    { id: 'pro', name: 'Professional', description: 'Technical and detailed explanations' }
  ]

  const handleSave = async () => {
    setIsSaving(true)
    try {
      saveApiConfig(config)
      // Show success feedback
      setTimeout(() => {
        setIsSaving(false)
        setIsOpen(false)
      }, 1000)
    } catch (error) {
      console.error('Error saving config:', error)
      setIsSaving(false)
    }
  }

  const getApiKeyPlaceholder = (provider) => {
    const placeholders = {
      openrouter: 'sk-or-v1-...',
      openai: 'sk-...',
      claude: 'sk-ant-...',
      gemini: 'AIza...'
    }
    return placeholders[provider] || 'Enter your API key'
  }

  const getProviderInstructions = (provider) => {
    const instructions = {
      openrouter: 'Get your API key from openrouter.ai/keys',
      openai: 'Get your API key from platform.openai.com/api-keys',
      claude: 'Get your API key from console.anthropic.com',
      gemini: 'Get your API key from makersuite.google.com/app/apikey'
    }
    return instructions[provider] || ''
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
          <Settings className="w-5 h-5" />
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto glass-card border-white/20">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Settings className="w-6 h-6" />
            Settings
          </DialogTitle>
          <DialogDescription>
            Configure your API settings and preferences
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="api" className="w-full">
          <TabsList className="grid w-full grid-cols-3 glass border-white/20">
            <TabsTrigger value="api" className="flex items-center gap-2">
              <Key className="w-4 h-4" />
              API
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="about" className="flex items-center gap-2">
              <Palette className="w-4 h-4" />
              About
            </TabsTrigger>
          </TabsList>

          <TabsContent value="api" className="space-y-6 mt-6">
            <Card className="glass border-white/20">
              <CardHeader>
                <CardTitle>API Provider</CardTitle>
                <CardDescription>
                  Choose your preferred AI provider
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {providers.map((provider) => (
                    <motion.div
                      key={provider.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card 
                        className={`cursor-pointer transition-all ${
                          config.provider === provider.id 
                            ? 'ring-2 ring-blue-500 bg-blue-500/10' 
                            : 'glass border-white/20 hover:border-white/40'
                        }`}
                        onClick={() => setConfig({ ...config, provider: provider.id })}
                      >
                        <CardContent className="p-4">
                          <h3 className="font-semibold">{provider.name}</h3>
                          <p className="text-sm text-muted-foreground">{provider.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-white/20">
              <CardHeader>
                <CardTitle>API Configuration</CardTitle>
                <CardDescription>
                  {getProviderInstructions(config.provider)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="apiKey">API Key</Label>
                  <div className="relative">
                    <Input
                      id="apiKey"
                      type={showApiKey ? "text" : "password"}
                      placeholder={getApiKeyPlaceholder(config.provider)}
                      value={config.apiKey}
                      onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                      className="glass border-white/20 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowApiKey(!showApiKey)}
                    >
                      {showApiKey ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="model">Model</Label>
                  <Select 
                    value={config.model} 
                    onValueChange={(value) => setConfig({ ...config, model: value })}
                  >
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select a model" />
                    </SelectTrigger>
                    <SelectContent>
                      {getAvailableModels(config.provider).map((model) => (
                        <SelectItem key={model} value={model}>
                          {model}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6 mt-6">
            <Card className="glass border-white/20">
              <CardHeader>
                <CardTitle>Default Settings</CardTitle>
                <CardDescription>
                  Set your preferred default explanation level
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Default Explanation Level</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {levels.map((level) => (
                      <motion.div
                        key={level.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Card 
                          className={`cursor-pointer transition-all ${
                            config.defaultLevel === level.id 
                              ? 'ring-2 ring-green-500 bg-green-500/10' 
                              : 'glass border-white/20 hover:border-white/40'
                          }`}
                          onClick={() => setConfig({ ...config, defaultLevel: level.id })}
                        >
                          <CardContent className="p-3">
                            <h4 className="font-medium">{level.name}</h4>
                            <p className="text-xs text-muted-foreground">{level.description}</p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="about" className="space-y-6 mt-6">
            <Card className="glass border-white/20">
              <CardHeader>
                <CardTitle>About Explainify</CardTitle>
                <CardDescription>
                  Transform complex content into clear explanations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Features</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Multi-level explanations (Kid, Beginner, Student, Pro)</li>
                    <li>• Support for multiple AI providers</li>
                    <li>• Beautiful glassmorphism design</li>
                    <li>• Dark/Light theme support</li>
                    <li>• Secure local storage for settings</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold">Privacy</h4>
                  <p className="text-sm text-muted-foreground">
                    Your API keys are stored locally in your browser and never sent to our servers. 
                    All explanations are generated directly through your chosen AI provider.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-3 pt-4 border-t border-white/20">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            disabled={isSaving}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            {isSaving ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
              />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Save Settings
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

