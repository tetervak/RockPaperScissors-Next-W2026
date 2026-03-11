import { Button } from "@mui/material";
import Link from "@mui/material/Link";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-top py-32 px-16 gap-8 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl text-green-700">Rock Paper Scissors Game</h1>
        <p>
          <Button href="/game-start"  variant="contained">
            Play Game
          </Button>
        </p>
        <p>
          <Link href="/game-end">
            Game End
          </Link>
        </p>
      </main>
    </div>
  );
}
