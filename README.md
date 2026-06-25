# Tic Tac Toe AI

A Tic Tac Toe game built with HTML, CSS, and JavaScript featuring an AI opponent powered by the Minimax algorithm.

## Features

* Single-player Tic Tac Toe
* AI opponent using the Minimax algorithm
* Winner and draw detection
* Game status display
* Reset/New Game button
* Responsive browser-based gameplay

## Technologies Used

* HTML
* CSS
* JavaScript

## How to Run

1. Download or clone the project.
2. Open `index.html` in a web browser.
3. Play against the AI.

No installation or additional dependencies are required.

## Game Rules

* The player uses **O**.
* The AI uses **X**.
* Players take turns placing their symbols on the board.
* The first player to place three symbols in a row, column, or diagonal wins.
* If all cells are filled and no player wins, the game ends in a draw.

## AI Implementation

The AI uses the **Minimax Algorithm** to determine the best possible move.

### Scoring

| Outcome     | Score |
| ----------- | ----- |
| AI Wins     | +10   |
| Player Wins | -10   |
| Draw        | 0     |

The algorithm explores all possible future game states and selects the move that produces the best outcome for the AI.

## Future Improvements

* Difficulty levels
* Alpha-Beta Pruning optimization
* Multiplayer mode
* Score tracking

## Author

**Anish Ghimire**
