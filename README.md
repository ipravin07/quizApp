# CodeQuiz — CS Challenge

I built a dark-themed quiz web app with HTML, CSS, and JavaScript. It tests your Computer Science knowledge across six core topics, with a countdown timer running on every question to keep you on your toes.
No frameworks. No build tools. Just open the file in a browser and play.

---

## What It Covers

The quiz pulls from six CS topic areas:

- **Data Structures** 
- **Algorithms** 
- **Object-Oriented Programming**
- **Operating Systems** 
- **Networking** 
- **Databases** 

---

## How It Works

When you start the quiz, 10 questions are picked and shuffled randomly so every round feels different. Each question gives you **15 seconds** to answer. Pick an option and you get instant feedback — green for correct, red for wrong — along with a short explanation so you actually learn from your mistakes.

At the end, you get a total score out of 100 and a rank based on how well you did:

| Score | Rank |
|-------|------|
| 100 | Perfect Score |
| 80 – 90 | Senior Dev |
| 60 – 70 | Junior Dev |
| 40 – 50 | Keep Grinding |
| Below 40 | Just Getting Started |

---

## Features

- **15-second countdown timer** 
- **Instant answer feedback** 
- **Score tracker** 
- **Progress bar** 
- **Randomized question order** 

---

## Getting Started

You don't need to install anything.

1. Open this project with the **link:** https://github.com/ipravin07/quizApp
2. Copy the code 
3. Open a code editor like- VS Code 
4. Hit **Start Quiz** and go

That's it.

---

## Customizing Questions

All questions are stored in a JavaScript array called `QUESTIONS` inside the HTML file. Each question looks like this:

```javascript
{
  category: "Data Structures",
  q: "Your question text here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  answer: 1,
  explain: "Short explanation shown after the answer."
}
```

---

## Built With

- **HTML** 
- **CSS**
- **JavaScript**


---
## 📸 Screenshots

![](Assets/screenShots/Screenshot1.png)
![](Assets/screenShots/Screenshot2.png)
![](Assets/screenShots/Screenshot3.png)
![](Assets/screenShots/Screenshot4.png)


---

## 👨‍💻  Author

  **PRAVIN MISHRA**

  * Github - https://github.com/ipravin07

---

## License

This project is open for personal and educational use. Feel free to modify it, add questions, or use it as a base for your own quiz app.
