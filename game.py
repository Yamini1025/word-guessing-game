import random
word_bank = ["manifest", "delusion", "envision", "dream", "aspiration", "intent"]
word = random.choice(word_bank)

guessedWord = ['_'] * len(word)
attempts = 10

while (attempts > 0):
    print('\nCurrent Word: ' + " ".join(guessedWord))
    guess = input("Guess a letter: ").lower()
    if guess in word:
        for i in range(len(word)):
            if word[i] == guess:
                guessedWord[i] = guess
                print("Great guess!")
    else:
        attempts-=1
        print("Wrong attempt! Attempts left: " + str(attempts))
    if '_' not in guessedWord:
        print('Good job!! You guessed the word: ' + word)
        break
        
    if attempts == 0 and '_' in guessedWord:
        print("\nYou've run out of attempts! The word was: " + word)
