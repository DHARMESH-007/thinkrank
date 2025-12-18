# ThinkRank - AI Interview Platform

ThinkRank is a professional AI-powered mock interview platform built with Next.js, TypeScript, and Google's Gemini AI. Our platform helps job seekers think smart and rank higher by providing personalized interview practice and detailed feedback.

## 🚀 Features

- **AI-Powered Questions**: Generate customized interview questions based on role, experience level, and tech stack
- **Real-time Feedback**: Get detailed analysis of your interview performance
- **Multiple Interview Types**: Support for Technical, Behavioral, and Mixed interviews
- **Professional UI**: Modern, responsive design with dark theme
- **Performance Analytics**: Detailed scoring across multiple categories
- **Progress Tracking**: Monitor your improvement over time

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **AI Integration**: Google Gemini AI API
- **Authentication**: Firebase (ready for integration)
- **State Management**: React hooks
- **Notifications**: Sonner toast notifications

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Google AI Studio API key

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd thinkrank
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_api_key
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

1. **Create an Interview**: Click "Start Interview" and fill in your job details
2. **Take the Interview**: Answer AI-generated questions relevant to your role
3. **Get Feedback**: Receive detailed analysis and improvement suggestions
4. **Track Progress**: Review your performance history and improvements

## 🔧 Configuration

### Google AI API Setup
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env.local` file

### Firebase Setup (Optional)
For authentication and data persistence:
1. Create a Firebase project
2. Add your Firebase configuration to `.env.local`
3. Enable Authentication and Firestore

## 📁 Project Structure

```
thinkrank/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── interview/         # Interview pages
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── public/               # Static assets
```

## 🎨 Customization

### Styling
- Modify `tailwind.config.ts` for theme customization
- Update `app/globals.css` for global styles
- Components use Tailwind CSS classes

### AI Prompts
- Edit prompts in `lib/gemini.ts`
- Customize question generation logic
- Adjust feedback criteria

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- **Netlify**: Configure build command as `npm run build`
- **Railway**: Use the provided Dockerfile
- **AWS/GCP**: Deploy as a Node.js application

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Google AI](https://ai.google.dev/) for the Gemini API
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

---

**Built with ❤️ by ThinkRank - Think Smart, Rank Higher**