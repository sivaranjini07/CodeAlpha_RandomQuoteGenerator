
import { useState } from "react";
import "./App.css";

const quotes = [
  {
    text: "The future depends on what you do today.",
    author: "Mahatma Gandhi"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan"
  },
  {
    text: "Success is the sum of small efforts repeated daily.",
    author: "Robert Collier"
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Great things are done by a series of small things brought together.",
    author: "Vincent van Gogh"
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
  },
  {
    text: "Your limitation is only your imagination.",
    author: "Unknown"
  },
  {
    text: "Stay hungry, stay foolish.",
    author: "Steve Jobs"
  }
];

function App() {
  const [currentQuote, setCurrentQuote] = useState(() => {
    return quotes[Math.floor(Math.random() * quotes.length)];
  });

  const generateQuote = () => {
    let newQuote;

    do {
      newQuote = quotes[Math.floor(Math.random() * quotes.length)];
    } while (newQuote.text === currentQuote.text);

    setCurrentQuote(newQuote);
  };

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(
        `"${currentQuote.text}" — ${currentQuote.author}`
      );
      alert("Quote copied successfully!");
    } catch {
      alert("Unable to copy the quote.");
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Random Quote Generator</h1>
        <p>Find inspiration in every quote</p>
      </header>

      <main>
        <div className="quote-card">
          <div className="quote-icon">❝</div>

          <h2>Today's Quote</h2>

          <p className="quote-text">
            "{currentQuote.text}"
          </p>

          <p className="quote-author">
            — {currentQuote.author}
          </p>

          <div className="button-group">
            <button onClick={generateQuote}>
              New Quote
            </button>

            <button className="copy-button" onClick={copyQuote}>
              Copy Quote
            </button>
          </div>
        </div>
      </main>

      <footer>
        <p>CodeAlpha Internship Project | Random Quote Generator</p>
      </footer>
    </div>
  );
}

export default App;
