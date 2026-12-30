# codeAlpha_Interactive_Language_Learning_App


# Word Pocket

A small web app for learning words, phrases, sentences and basic grammar in Spanish, French and Japanese. It uses plain HTML, CSS and JavaScript, with no framework or build step.

## Contents

- [Features](#features)
- [How to use](#how-to-use)
- [Project structure](#project-structure)
- [Run it](#run-it)
- [Add words or languages](#add-words-or-languages)
- [How the code works](#how-the-code-works)
- [How data is stored](#how-data-is-stored)
- [Publish with GitHub Pages](#publish-with-github-pages)
- [Troubleshooting](#troubleshooting)
- [Known limitations](#known-limitations)
- [Contributing](#contributing)
- [Ideas for later](#ideas-for-later)
- [License](#license)

## Features

- **Daily lesson:** 8 flashcards, with cards you haven't learned shown first.
- **Practice:** browse all cards, or filter by Vocabulary, Phrases, Sentences or Grammar.
- **Pronunciation:** a written guide on each card, plus audio through the browser's speech synthesis.
- **Quizzes:** up to 8 multiple-choice questions. A wrong answer moves that word back to "still learning".
- **Progress:** learned cards per category, daily streak and your last 5 quiz scores per language.
- **Light and dark mode**, following your system setting.

## How to use

Pick a language from the menu at the top right, then use the four tabs.

| Tab | What you do |
| --- | --- |
| Today | Study 8 cards. Tap a card to flip it, press **Listen**, then choose **I know this** or **Still learning**. |
| Practice | Go through every card, or one category at a time. |
| Quiz | Choose a category and pick the meaning of each word or sentence. |
| Progress | See your streak, learned cards per category and recent scores. |

The starter set has 23 items per language (69 in total): 6 vocabulary, 6 phrases, 5 sentences and 6 grammar.

A day counts towards your streak when you mark a card or finish a quiz.

## Project structure

```
word-pocket/
├── index.html      Page layout
├── css/style.css   Colours and styling
├── js/data.js      Languages and learning content
├── js/app.js       Lessons, quizzes and progress
├── README.md
├── LICENSE
└── .gitignore
```

## Run it

1. Download or clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/word-pocket.git
   ```
2. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.

## Add words or languages

Content lives in `js/data.js`. Each item is `word|pronunciation|meaning`, and items are separated by `;`. Don't use `|` or `;` inside an item.

Each language has a speech code and four strings, in this order: vocabulary, phrases, sentences, grammar. To add a language, add an entry inside `DATA`:

```js
German:{code:"de-DE",c:[
  "Wasser|VAH-ser|water;Haus|hows|house;Buch|bookh|book;Brot|broht|bread",
  "Hallo|HAH-loh|Hello;Danke|DAHN-kuh|Thank you;Bitte|BIT-uh|Please;Tschüss|chews|Bye",
  "Ich verstehe nicht.|ikh fair-SHTAY-uh nikht|I don't understand.;Ich heiße Ana.|ikh HY-suh AH-nah|My name is Ana.;Es ist heiß.|es ist hys|It is hot.;Ich bin hier.|ikh bin heer|I am here.",
  "ich bin|ikh bin|I am;du bist|doo bist|you are (informal);der|dair|the (masculine);die|dee|the (feminine)"
]},
```

Add at least 4 items per category so each quiz question has 4 choices.

## How the code works

`index.html` loads `js/data.js` first and then `js/app.js`, so the content exists before the app starts. The screen is redrawn by `render()` after each action.

| Function in `app.js` | Purpose |
| --- | --- |
| `items()` | Turns the text in `DATA` into card objects for the chosen language. |
| `start()` | Builds the deck. For Today, unlearned cards come first, in an order based on the date. |
| `cards()` | Draws the flashcard screen. |
| `mark()` | Records a card as learned or still learning. |
| `newQuiz()` | Picks questions and wrong answers from the same category. |
| `quizView()` | Draws questions, checks answers and saves the score. |
| `progress()` | Calculates the streak and category totals. |
| `speak()` | Reads a word aloud with the Web Speech API. |

Quiz answers never mark a word as learned. Only **I know this** does that.

## How data is stored

Progress is saved in the browser's `localStorage` under the key `wordpocket-v1`. It stays on that browser and device. Clearing site data erases it. There is no account or cloud sync.

The saved value looks like this:

```json
{
  "lang": "Spanish",
  "known": { "Spanish:agua": 1 },
  "days": ["2026-12-30"],
  "scores": [{ "l": "Spanish", "d": "2026-12-30", "s": 6, "n": 8 }]
}
```

## Publish with GitHub Pages

In your repository, go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Troubleshooting

- **No sound:** try Chrome or Edge, and check that a voice for the language is installed on your device.
- **Blank page:** make sure the `css` and `js` folders sit next to `index.html`.
- **Different font offline:** the font loads from Google Fonts, so a system font is used without internet.

## Known limitations

- The word set is small and meant as a starting point.
- Pronunciation guides are approximate. Listen to the audio or a native speaker too.
- Audio quality depends on the voices installed on your device.
- There are no automated tests.

## Contributing

1. Fork the repository and create a branch: `git checkout -b add-german`
2. Make your change and try all four tabs in a browser.
3. Commit, push and open a pull request describing what changed.

## Ideas for later

- Cloud sync with Firebase
- Spaced repetition
- Typing and listening exercises
- More languages and words

## License

MIT. See [LICENSE](LICENSE).