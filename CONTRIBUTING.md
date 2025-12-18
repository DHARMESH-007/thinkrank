# Contributing to AI Mock Interview System

Thank you for your interest in contributing to the AI Mock Interview System! This document provides guidelines and information for contributors.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/ai-mock-interview-system.git
   cd ai-mock-interview-system
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   # Add your Google AI API key and other required variables
   ```
5. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🛠️ Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow the existing code formatting (Prettier configuration)
- Use meaningful variable and function names
- Add comments for complex logic

### Component Structure
- Use functional components with hooks
- Keep components small and focused
- Use the established folder structure:
  ```
  components/
  ├── ui/          # Reusable UI components
  ├── forms/       # Form components
  └── layout/      # Layout components
  ```

### Styling
- Use Tailwind CSS for styling
- Follow the existing design system
- Use the predefined color palette and spacing
- Ensure responsive design for all components

## 📝 Commit Guidelines

We follow conventional commits for clear and consistent commit messages:

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Example:
```bash
git commit -m "feat: add voice recording functionality to interview page"
```

## 🧪 Testing

- Write tests for new features
- Ensure existing tests pass before submitting
- Test on different screen sizes and devices
- Verify AI integration works correctly

## 📋 Pull Request Process

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following the guidelines above

3. **Test thoroughly**:
   - Run the development server
   - Test all affected functionality
   - Check responsive design

4. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: your descriptive commit message"
   ```

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request** on GitHub with:
   - Clear title and description
   - Screenshots for UI changes
   - List of changes made
   - Any breaking changes

## 🐛 Bug Reports

When reporting bugs, please include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Browser and device information
- Console errors (if any)

## 💡 Feature Requests

For feature requests, please provide:
- Clear description of the feature
- Use case and benefits
- Possible implementation approach
- Mockups or examples (if applicable)

## 🔧 Technical Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **AI**: Google Gemini AI
- **State Management**: React hooks
- **Build Tool**: Next.js built-in bundler

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Google AI Documentation](https://ai.google.dev/docs)

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow the project's coding standards

## 📞 Getting Help

If you need help or have questions:
- Check existing issues and discussions
- Create a new issue with the "question" label
- Join our community discussions

Thank you for contributing to make interview preparation better for everyone! 🚀