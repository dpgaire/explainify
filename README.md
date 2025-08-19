# Explainify

A premium web application that explains complex text at 4 different levels (Kid, Beginner, Student, Pro) with beautiful glassmorphism UI, dark/light themes, and smooth animations.

## Features

- **Multi-level Explanations**: Get explanations tailored for different audiences
  - Kid (5yo): Simple, fun explanations using analogies
  - Beginner: Easy to understand for everyone
  - Student: Academic level explanations
  - Pro: Technical and detailed explanations

- **Multiple AI Providers**: Support for OpenRouter, OpenAI, Claude, and Gemini
- **Beautiful UI**: Glassmorphism design with smooth animations
- **Dark/Light Theme**: Automatic theme switching with manual override
- **Settings Panel**: Configure API keys, providers, and preferences
- **Local Storage**: Secure local storage for settings (never sent to servers)
- **Responsive Design**: Works on desktop and mobile devices

## Setup Instructions

### Prerequisites
- Node.js 18+ and pnpm (or npm/yarn)
- API key from one of the supported providers

### Installation

1. **Extract the project files**
   ```bash
   unzip explainify-source.zip
   cd explainify
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   # or
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`

### Configuration

1. **Click the Settings button** (gear icon) in the top right
2. **Choose your AI provider**:
   - **OpenRouter** (Recommended): Get API key from [openrouter.ai/keys](https://openrouter.ai/keys)
   - **OpenAI**: Get API key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - **Claude**: Get API key from [console.anthropic.com](https://console.anthropic.com)
   - **Gemini**: Get API key from [makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)

3. **Enter your API key** and select your preferred model
4. **Set default explanation level** in Preferences tab
5. **Click Save Settings**

### Building for Production

```bash
pnpm run build
# or
npm run build
```

The built files will be in the `dist/` directory.

## Usage

1. **Paste any complex text** into the input area (articles, legal documents, code, scientific papers, etc.)
2. **Click "Explain"** to generate explanations at all levels
3. **Switch between tabs** to see different explanation levels
4. **Use the settings panel** to configure your preferences

## Technology Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling and responsive design
- **Framer Motion** - Smooth animations
- **shadcn/ui** - UI component library
- **next-themes** - Theme management
- **Lucide React** - Icons

## Privacy & Security

- API keys are stored locally in your browser only
- No data is sent to our servers
- All explanations are generated directly through your chosen AI provider
- Settings are saved in localStorage and never transmitted

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please check the settings panel and ensure your API key is correctly configured for your chosen provider.

