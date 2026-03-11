export enum Choice {
    ROCK = "rock",
    PAPER = "paper",
    SCISSORS = "scissors"
}

export enum GameResult {
    USER_WINS = "User Wins", COMPUTER_WINS = "Computer Wins", REPLAY = "Replay"
}

export interface GameData {
    computerChoice: Choice;
    userChoice: Choice;
    gameResult: GameResult;
}

const choices: Choice[] = [Choice.ROCK, Choice.PAPER, Choice.SCISSORS];

export function getRandomChoice(): Choice {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

export function getGameResult(userChoice: Choice, computerChoice: Choice): GameResult {
    /*
     * The intuition is that given the choices array where each choice is 
     * carefully arranged, we can find the win condition simply by finding, 
     * from left to right, the choice that is the furthest away from the other.
     *
     * For e.g., let's consider a situation where the user chooses PAPER and
     * computer chooses SCISSORS. Taking a look at the choices array, PAPER is 
     * at index `1` while SCISSORS is at index `2`.
     * The distance, going from left to right, from PAPER(`1`) to SCISSORS(`2`)
     * is 1.
     * Similarly, the distance, going from left to right and wrapping around, 
     * from SCISSORS(`2`) to PAPER(`1`) is 2.
     * Since 2 > 1, SCISSORS beats PAPER and thus, computer wins.
     *
     * This, in my opinion, is a much better approach than a big switch 
     * statement as it also allows us to add other choices if we need/want to.
     * This is also a much better implementation. You avoid getting lost in 
     * conditional logic. The only thing to worry about here is the order of 
     * the choices.
     *
     * @mellowboyxd
     * */

    if (userChoice === computerChoice)
        return GameResult.REPLAY;

    const userIdx = choices.findIndex(choice => choice === userChoice);
    const computerIdx = choices.findIndex(choice => choice == computerChoice);

    const distFromUserToComp = (choices.length + (computerIdx - userIdx)) % choices.length;
    const distFromCompToUser = (choices.length + (userIdx - computerIdx)) % choices.length;

    return (distFromCompToUser > distFromUserToComp) ? GameResult.COMPUTER_WINS : GameResult.USER_WINS;
}
