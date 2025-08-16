# 🎯 Quiz App

A fully functional, responsive quiz web application built with vanilla HTML, CSS, and JavaScript. Test your knowledge across different domains with varying difficulty levels!

## ✨ Features

### 🏠 User Experience
- **Personalized Welcome**: Enter your name for a customized experience
- **Smooth Navigation**: Intuitive flow between different screens
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🎓 Quiz Domains
1. **General Knowledge (GK)** - Test your world knowledge
2. **Programming** - Challenge your coding expertise  
3. **Indian Hindu Mythology** - Explore ancient stories and legends

### 📊 Difficulty Levels
- **Easy** - 5 basic questions per domain
- **Medium** - 5 moderate questions per domain
- **Hard** - 5 challenging questions per domain

### 🎯 Quiz Features
- **Randomized Questions**: 5 questions randomly selected from your chosen category
- **Progress Tracking**: Visual progress bar and question counter
- **Interactive Options**: Click to select answers with visual feedback
- **Immediate Feedback**: See correct/incorrect answers instantly
- **Smart Navigation**: Next button appears after answering

### 🏆 Scoring System
- **Score Display**: Final score out of 5
- **Result Messages**:
  - 🏆 **Excellent** (5/5) - Perfect score!
  - 👍 **Good Try** (3-4/5) - Solid knowledge
  - 💪 **Keep Practicing** (0-2/5) - Room for improvement

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser!

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. That's it! The app is ready to use

### File Structure
```
quiz-app/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # Quiz logic and functionality
└── README.md           # This documentation
```

## 🎮 How to Use

1. **Start Quiz**: Enter your name and click "Start Quiz"
2. **Choose Domain**: Select from GK, Programming, or Mythology
3. **Select Difficulty**: Pick Easy, Medium, or Hard level
4. **Answer Questions**: Click on your chosen option (A, B, C, or D)
5. **Navigate**: Use "Next Question" to proceed or "Submit Quiz" on the last question
6. **View Results**: See your score and get personalized feedback
7. **Continue**: Retry the same quiz, start a new one, or return home

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **Vanilla JavaScript**: No frameworks or external dependencies

### Key Features
- **Modular Code**: Well-structured, commented JavaScript functions
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Smooth Animations**: CSS transitions and keyframe animations
- **Cross-browser Compatible**: Works on all modern browsers

### Question Bank
- **Total Questions**: 45 (15 per domain)
- **Questions per Quiz**: 5 (randomly selected)
- **Question Format**: Multiple choice with 4 options (A, B, C, D)
- **Scoring**: 1 point per correct answer

## 🎨 Design Features

### Visual Elements
- **Modern UI**: Clean, minimalist design with gradient backgrounds
- **Interactive Cards**: Hover effects and smooth transitions
- **Progress Indicators**: Visual progress bar and question counter
- **Color Coding**: Different colors for correct/incorrect answers

### Responsive Breakpoints
- **Desktop**: Full layout with grid-based card arrangement
- **Tablet**: Adjusted spacing and font sizes
- **Mobile**: Single-column layout with optimized touch targets

## 🔧 Customization

### Adding New Questions
To add more questions, edit the `questionBank` object in `script.js`:

```javascript
const questionBank = {
    yourDomain: {
        difficulty: [
            {
                question: "Your question here?",
                options: ["Option A", "Option B", "Option C", "Option D"],
                correct: "A" // Correct option letter
            }
        ]
    }
};
```

### Styling Changes
- Modify colors in `styles.css`
- Adjust animations and transitions
- Change layout and spacing as needed

## 🌟 Future Enhancements

Potential improvements for future versions:
- **Timer**: Add countdown timer for each question
- **Leaderboard**: Store and display high scores
- **More Domains**: Add science, history, sports, etc.
- **Question Types**: Multiple choice, true/false, fill-in-the-blank
- **Sound Effects**: Audio feedback for correct/incorrect answers
- **Dark Mode**: Toggle between light and dark themes

## 📱 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Feel free to contribute to this project by:
- Adding new questions to the question bank
- Improving the UI/UX design
- Adding new features or functionality
- Fixing bugs or improving performance

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with vanilla web technologies for maximum compatibility
- Designed for educational and entertainment purposes
- Inspired by modern quiz applications and learning platforms

---

**Enjoy testing your knowledge! 🧠✨**
