# Contributing to Outfit Canvas

Thank you for your interest in contributing to Outfit Canvas! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Setup
1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/Kerby-Medirect/outfit-canvas.git
   cd outfit-canvas
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🛠 Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow the existing code style and conventions
- Use meaningful variable and function names
- Add comments for complex logic

### Component Structure
- Keep components small and focused
- Use TypeScript interfaces for props
- Follow the existing folder structure:
  ```
  src/
  ├── components/     # React components
  ├── store/         # State management
  ├── types/         # TypeScript definitions
  ├── utils/         # Utility functions
  └── data/          # Sample data
  ```

### State Management
- Use Zustand for global state
- Keep state minimal and normalized
- Use TypeScript for state typing

### Styling
- Use TailwindCSS for styling
- Follow responsive design principles
- Maintain consistency with existing design

## 📝 Pull Request Process

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**:
   - Write clean, documented code
   - Add tests if applicable
   - Ensure the app builds without errors

3. **Test your changes**:
   ```bash
   npm run build
   npm run lint
   ```

4. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**:
   - Provide a clear description of your changes
   - Reference any related issues
   - Include screenshots for UI changes

## 🐛 Bug Reports

When reporting bugs, please include:
- Steps to reproduce the issue
- Expected vs actual behavior
- Browser and OS information
- Screenshots or error messages

## 💡 Feature Requests

For feature requests, please:
- Check if the feature already exists
- Provide a clear use case
- Describe the expected behavior
- Consider the impact on existing functionality

## 🎯 Areas for Contribution

We welcome contributions in these areas:
- **UI/UX improvements**: Better design, animations, accessibility
- **New features**: Weather integration, color coordination, social sharing
- **Performance**: Optimization, code splitting, lazy loading
- **Testing**: Unit tests, integration tests, E2E tests
- **Documentation**: Tutorials, API docs, examples
- **Bug fixes**: Any reported issues

## 📋 Commit Message Guidelines

Use conventional commits:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

Examples:
```
feat: add random outfit generator
fix: resolve drag and drop issue on mobile
docs: update installation instructions
```

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Focus on the project goals

## 📞 Getting Help

If you need help:
- Check the README for basic setup
- Look through existing issues
- Create a new issue with the "question" label
- Reach out to maintainers

Thank you for contributing to Outfit Canvas! 🎨👗
