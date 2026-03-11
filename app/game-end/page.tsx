'use client'
import Link from "@mui/material/Link";
import {useGame} from "@/app/context/GameContext";
import { useRouter } from "next/navigation";
import { Button } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function GameEnd() {
    const router = useRouter();
    const {gameData, resetGame} = useGame();
    const onPlayAgainClick = () =>{
        resetGame();
        router.back();
    }
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
            <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-top py-32 px-16 gap-8 bg-white dark:bg-black sm:items-start">
            <h1 className="text-3xl text-green-700">Game End</h1>
                <p className="text-xl">
                    <span className="font-bold">User choice:</span>
                    <span className="text-indigo-600 italic ml-2">{gameData.userChoice}</span>
                </p>
                <p className="text-xl">
                    <span className="font-bold">Computer choice:</span>
                    <span className="text-indigo-600 italic ml-2">{gameData.computerChoice}</span>
                </p>
                <p className="text-xl">
                    <span className="font-bold">Result:</span>
                    <span className="text-orange-400 italic ml-2">{gameData.gameResult}</span>
                </p>
                <p>
                    <Button variant="contained" onClick={onPlayAgainClick}><ArrowBackIcon /> Play Again</Button>
                </p>
                <p>
                    <Link href="/">
                        <HomeIcon /> Home
                    </Link>
                </p>
            </main>
        </div>
    );
}
