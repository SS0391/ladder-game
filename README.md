# Stige Spillet -- Snakes & Ladders

A ladder game made by using **React** , **Vite** and **CSS Modules**

> **Status of the game at this time**
> As of today, the game is the classic Ladder and snakes game - but in the future I would like to implement a ladder game with cats, dogs and mouses
> Where the cat is the Player and dogs will scare the cat to run backwards and fall on a ladder - While the mouse is ment for the cat to either chase the mouse forward or backwards, it will depend on how high of a number the player gets 4 and upwards will get the player to move forward - while 3 and below will make the player move backwards.

> Will change alot on the design part of the project - has now had help with the design from an AI - so I can focus on the logic of the project

---

## Current Features

- **Local Multiplayer (2–4 Players):** Easily choose between 2, 3, or 4 players on the setup screen before starting a match.
- **Animated 3D-Style Dice & Step-by-Step Movement:** Features a visual 3x3 dot dice that shakes and cycles through numbers when rolled, followed by smooth, square-by-square token movement across the board.
- **SVG Board Overlay:** Uses a responsive CSS Grid for the 10x10 zigzag board paired with a scalable `<svg>` overlay to accurately draw ladders and snakes between squares.
- **Light & Dark Mode:** Includes a persistent theme toggle button at the bottom of the screen powered by CSS custom properties and `localStorage`.
- **First-Time Rules Popup:** Automatically displays a "How to Play" modal for first-time players (tracked via `localStorage`), with a `?` button in the corner to reopen the rules at any time.
- **Winner Celebration & Rematch:** Announces the winner in a modal once square 100 is reached, allowing players to immediately start a rematch on a newly generated board or return to player setup. -- Winner celebrations will get a change and a better design

## Tech Stack & Architecture

- **React 19** (Hooks: `UseState`, `useEffect`, `useContext`)
- **Vite** (Fast development server and bundler)
- **CSS Modules and CSS Variables** (Scoped component styling with global theming)

```text
src/
├── components/          # UI components and their scoped .module.css files
│   ├── Board.jsx        # 10x10 zigzag CSS Grid + SVG snakes/ladders overlay
│   ├── Controls.jsx     # Active turn indicator, dice trigger, status log & scoreboard
│   ├── Dice.jsx         # Animated 3x3 dot-grid dice component
│   ├── RulesModal.jsx   # How-to-play popup modal
│   ├── SetupScreen.jsx  # Pre-game player count selection (2–4 players)
│   ├── ThemeToggle.jsx  # Floating Light/Dark mode switch
│   └── WinnerModal.jsx  # End-of-game celebration and rematch options
├── Context/             # Global state management (avoids prop drilling)
│   ├── GameContext/     # Core game state, turn referee (useEffect), and rules state
│   └── ThemeContext/    # Light/Dark mode state synced with HTML root classes
├── Hooks/               # Custom reusable React hooks
│   └── localStorage.js  # Syncs state with browser localStorage
├── utils/               # Pure JavaScript helpers and game actions
│   ├── boardHelpers.js  # Player creation and random snake/ladder generator
│   └── diceActions.js  # Timed dice roll animation and step-by-step movement logic
|   └── useGameJudge.js # The movement logic of the players
├── App.jsx              # Main layout wrapper and screen router
└── index.css            # Global CSS variables for Light and Dark themes
```

## Getting started

### Prerequisites

Need [Node.js](https://nodejs.org) installed on your computer

### Installation & Running Locally

1. **Clone the repository:**

   ```bash
   git clone <https://github.com/SS0391/ladder-game.git>
   cd <create a project folder>
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the Vite development server:**

   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   Used on Localhost on your own computer
   Can also be tested on the Github Pages
   **https://ss0391.github.io/ladder-game/**

---

## Future Plans for the game

At this time the game works perfectly under the core rules of the Ladder and Snakes game(stigespillet)

- **Cats, dogs and Mice Theme** as mention over, I would like to implement a theme of the game where the Cat is the main character - Dogs scare the cat and mice sends the cat all over the place to try and catch the mice

- **Random Player names** Would like to make it possible for the players to have their own Gamer tags

- **Random sizes of the board** I would like make it possible for 3 different sizes of the map - for shorter games. Longer games and the normal game type

- **Changes of the design of the game** I would like to change the ladders. add cats, dogs and mice svg's or pictures to make the game more interactive.

## License

This prosject i made for learning purpose - but I would like to continue working on it by my self at this time - to implement my own ideas
