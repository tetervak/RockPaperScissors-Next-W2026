'use client'
import Link from "@mui/material/Link";
import { useRouter } from 'next/navigation';
import {Choice} from "@/app/domain/game";
import {useGame} from "@/app/context/GameContext";
import { Button } from "@mui/material";
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import CheckIcon from '@mui/icons-material/Check';

export default function GameStart() {

    const router = useRouter();
    const { gameData, updateUserChoice, updateComputerChoice, updateGameResult} = useGame();
    const onClickPlay = () => {
        updateComputerChoice();
        updateGameResult();
        router.push('/game-end');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
            <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-top py-32 px-16 gap-8 bg-white dark:bg-black sm:items-start">
            <h1 className="text-3xl text-green-700">Game Start</h1>
                <FormControl>
                    <FormLabel id="user-choice-label">User Choice</FormLabel>
                    <RadioGroup
                        aria-labelledby="user-choice-label"
                        value={gameData.userChoice}
                        name="user-choice"
                        onChange={(e) => updateUserChoice(e.target.value as Choice)}>
                        <FormControlLabel value={Choice.ROCK} control={<Radio />} label="Rock" />
                        <FormControlLabel value={Choice.PAPER} control={<Radio />} label="Paper" />
                        <FormControlLabel value={Choice.SCISSORS} control={<Radio />} label="Scissors" />
                    </RadioGroup>
                </FormControl>

                <Button variant="contained" onClick={onClickPlay}>Play <CheckIcon /></Button>
                <ul>
                    <li>
                        <Link href="/game-end">
                            Game End
                        </Link>
                    </li>
                    <li>
                        <Link href="/">
                            Home
                        </Link>
                    </li>
                </ul>
            </main>
        </div>
    );
}
