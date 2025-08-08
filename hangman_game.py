import random

def display_hangman(tries):
    """
    Display the hangman ASCII art based on the number of tries left
    """
    stages = [  # Final state: head, torso, both arms, both legs
        """
           --------
           |      |
           |      O
           |     \\|/
           |      |
           |     / \\
           -
        """,
        # Head, torso, both arms, one leg
        """
           --------
           |      |
           |      O
           |     \\|/
           |      |
           |     /
           -
        """,
        # Head, torso, both arms
        """
           --------
           |      |
           |      O
           |     \\|/
           |      |
           |
           -
        """,
        # Head, torso, one arm
        """
           --------
           |      |
           |      O
           |     \\|
           |      |
           |
           -
        """,
        # Head and torso
        """
           --------
           |      |
           |      O
           |      |
           |      |
           |
           -
        """,
        # Head only
        """
           --------
           |      |
           |      O
           |
           |
           |
           -
        """,
        # Initial empty state
        """
           --------
           |      |
           |
           |
           |
           |
           -
        """
    ]
    return stages[tries]

def play_hangman():
    """
    Main function to play the Hangman game
    """
    # 5 predefined words as required
    words = ['PYTHON', 'PROGRAMMING', 'INTERNSHIP', 'TECHNOLOGY', 'DEVELOPMENT']
    
    # Select a random word from the list
    word = random.choice(words)
    word_letters = set(word)  # Letters in the word
    alphabet = set('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    used_letters = set()  # Letters guessed by the user
    
    lives = 6  # Number of incorrect guesses allowed
    
    # Getting user input
    while len(word_letters) > 0 and lives > 0:
        print('\n' + '='*50)
        print(f'You have {lives} lives left.')
        print('Used letters:', ' '.join(used_letters))
        
        # What current word is (ie W - R D)
        word_list = [letter if letter in used_letters else '-' for letter in word]
        print(display_hangman(lives))
        print('Current word:', ' '.join(word_list))
        
        # Getting user input
        user_letter = input('Guess a letter: ').upper()
        if user_letter in alphabet - used_letters:
            used_letters.add(user_letter)
            if user_letter in word_letters:
                word_letters.remove(user_letter)
                print(f'\nGood job! "{user_letter}" is in the word.')
            else:
                lives = lives - 1
                print(f'\nSorry, "{user_letter}" is not in the word.')
                
        elif user_letter in used_letters:
            print('\nYou have already used that letter. Please try again.')
            
        else:
            print('\nThat is not a valid letter.')
    
    # Gets here when len(word_letters) == 0 OR when lives == 0
    if lives == 0:
        print(display_hangman(lives))
        print(f'Sorry, you died. The word was "{word}"')
    else:
        print(f'Congratulations! You guessed the word "{word}"!')

def main():
    """
    Main function to run the game
    """
    print("="*60)
    print("           WELCOME TO HANGMAN GAME")
    print("="*60)
    print("Rules:")
    print("- You have 6 lives to guess the word")
    print("- Guess one letter at a time")
    print("- Try to guess the word before the hangman is complete!")
    print("="*60)
    
    while True:
        play_hangman()
        play_again = input("\nWould you like to play again? (y/n): ").lower()
        if play_again != 'y':
            print("\nThanks for playing! Goodbye!")
            break

if __name__ == "__main__":
    main() 