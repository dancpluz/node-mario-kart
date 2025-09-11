# 🏁 Mario Kart - Terminal Race 🏁

<picture>
  <img src="./imgs/header.gif" align="right" width="25%"/>
</picture>

A fun turn-based racing game in your terminal, inspired by the classic Mario Kart, built with Node.js and TypeScript. Choose your character, compete with luck, let the dice decide the grand champion!

This project was developed as part of a project challenge from the **Mobile Developer** bootcamp on the **DIO (Digital Innovation One)** platform.

<p align="left">
  <img src="https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Badge"/>
  <img src="https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js Badge"/>
  <img src="https://img.shields.io/badge/prompts-232323?style=for-the-badge&logo=npm&logoColor=white" alt="Prompts Badge"/>
</p>

## 📚 About

This project is a simulation of a Mario Kart race that runs entirely in the terminal. Two players choose their favorite characters, each with unique attributes of `speed`, `handling`, and `power`. The race unfolds over 5 rounds, where the track type (`Straight`, `Curve`, or `Clash`) is randomly drawn, testing the different skills of the competitors.

The goal was to apply concepts of **Node.js** and interactive terminal manipulation in a fun way. Although the original challenge was proposed in JavaScript, I took the opportunity to develop it in **TypeScript** as a personal challenge to apply and strengthen my knowledge of static typing.

## Characters

<table style="border-collapse: collapse; width: 800px; margin: 0 auto;">
<tr>
    <td style="border: 1px solid white; text-align: center;">
        <p>Mario</p>
        <img src="./imgs/mario.gif" alt="Mario Kart" width="60" height="60">
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Speed: 4</p>
        <p>Handling: 3</p>
        <p>Power: 3</p>
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Peach</p>
        <img src="./imgs/peach.gif" alt="Mario Kart" width="60" height="60">
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Speed: 3</p>
        <p>Handling: 4</p>
        <p>Power: 2</p>
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Yoshi</p>
        <img src="./imgs/yoshi.gif" alt="Mario Kart" width="60" height="60">
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Speed: 2</p>
        <p>Handling: 4</p>
        <p>Power: 3</p>
    </td>
</tr>
<tr>
    <td style="border: 1px solid white; text-align: center;">
        <p>Bowser</p>
        <img src="./imgs/bowser.gif" alt="Mario Kart" width="60" height="60">
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Speed: 5</p>
        <p>Handling: 2</p>
        <p>Power: 5</p>
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Luigi</p>
        <img src="./imgs/luigi.gif" alt="Mario Kart" width="60" height="60">
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Speed: 3</p>
        <p>Handling: 4</p>
        <p>Power: 4</p>
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Donkey Kong</p>
        <img src="./imgs/dk.gif" alt="Mario Kart" width="60" height="60">
    </td>
    <td style="border: 1px solid white; text-align: center;">
        <p>Speed: 2</p>
        <p>Handling: 2</p>
        <p>Power: 5</p>
    </td>
</tr>
</table>

## 📌 Features

-   **Interactive Character Selection:** A terminal-based menu for two players to choose their racers.
-   **Attribute System:** Each character (Mario, Luigi, Peach, etc.) has different stats that influence their performance.
-   **Random Tracks:** In each round, a track type is randomly selected, requiring a different attribute (`speed` for Straights, `handling` for Curves).
-   **"Clash" Mechanic:** `Clash` tracks use the `power` attribute. The winner not only gains a point but also makes the loser lose one!
-   **Colorful and Emoji-Rich Output:** Visual feedback in the terminal makes the experience more enjoyable and easier to follow.
-   **Tie-Breaker System:** If the race ends in a tie, an extra "sudden death" round is initiated to decide the winner.

## 🛠 Built With

-   **Node.js:** JavaScript runtime environment.
-   **TypeScript:** A statically typed superset of JavaScript.
-   **tsx:** A tool to run TypeScript files directly without a separate build step.
-   **prompts:** A library for creating interactive terminal prompts and menus.

## 👨‍💻 How to Run

To run this project locally, follow the steps below.

**Prerequisites:**
* Node.js (v18 or higher)
* npm or yarn

```bash
# 1. Clone the repository
git clone https://github.com/dancpluz/node-mario-kart.git
```
```bash
# 2. Navigate to the project directory
$ cd node-mario-kart
```
```bash
# 3. Install the dependencies
$ npm install
```
```bash
# 4. Start the game
$ npm run start
```

## 🎮 Gameplay

The game is controlled entirely through the terminal:
-   Use the **arrow keys (↑ and ↓)** to navigate the character selection menu.
-   Press **Enter** to confirm your choice.
-   Follow the prompts and watch the race unfold!

## 👥 Author

-   **Daniel Luz** - [GitHub](https://github.com/dancpluz)

## 🤝 Acknowledgements

-   Gratitude to **DIO (Digital Innovation One)** for providing the challenge and the knowledge base for developing this project during the **Mobile Developer** bootcamp.
-   A special thanks to the instructor, **Felipe Aguiar**, for his excellent guidance and course content.