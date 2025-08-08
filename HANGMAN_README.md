# Hangman Game - Python Programming Internship Project

## Project Overview
This is a text-based Hangman game created for the Youth Tech Link Python Programming Internship Program. The game demonstrates core Python programming concepts including loops, conditions, and string handling.

## Features
- **5 Predefined Words**: PYTHON, PROGRAMMING, INTERNSHIP, TECHNOLOGY, DEVELOPMENT
- **6 Incorrect Guesses Allowed**: Players have 6 lives to guess the word
- **Visual ASCII Art**: Displays the hangman drawing that builds up with each wrong guess
- **User-Friendly Interface**: Clear instructions and feedback for each guess
- **Input Validation**: Handles invalid inputs and already-used letters
- **Replay Option**: Play multiple games in one session

## How to Run
1. Make sure you have Python installed on your system
2. Open a terminal/command prompt
3. Navigate to the project directory
4. Run the game:
   ```bash
   python hangman_game.py
   ```

## Game Rules
1. The computer randomly selects one of the 5 predefined words
2. You have 6 lives (incorrect guesses) to guess the word
3. Guess one letter at a time
4. Correct guesses reveal the letter in the word
5. Incorrect guesses reduce your lives and add to the hangman drawing
6. Win by guessing all letters before running out of lives

## Python Concepts Demonstrated
- **Loops**: `while` loops for game flow and `for` loops for string processing
- **Conditions**: `if-elif-else` statements for game logic
- **String Handling**: String manipulation, character checking, and display formatting
- **Functions**: Modular code organization with separate functions
- **Data Structures**: Sets for efficient letter tracking
- **Random Module**: For word selection
- **User Input**: Interactive console-based gameplay

## Code Structure
- `display_hangman(tries)`: Displays ASCII art based on remaining lives
- `play_hangman()`: Main game logic and flow
- `main()`: Entry point with welcome message and replay functionality

## Sample Game Output
```
============================================================
           WELCOME TO HANGMAN GAME
============================================================
Rules:
- You have 6 lives to guess the word
- Guess one letter at a time
- Try to guess the word before the hangman is complete!
============================================================

==================================================
You have 6 lives left.
Used letters: 

           --------
           |      |
           |
           |
           |
           |
           -

Current word: - - - - - - - - - - - -
Guess a letter: P

Good job! "P" is in the word.
```

## Project Requirements Met
✅ Basic text-based Hangman game  
✅ 5 predefined words  
✅ 6 incorrect guesses allowed  
✅ Core Python logic with loops, conditions, and string handling  

## Author
Created for Youth Tech Link Python Programming Internship Program

## Repository
GitHub Repository: `YouthTech_Python_HangmanGame` 