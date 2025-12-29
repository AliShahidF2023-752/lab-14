import { FunctionSquare } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-card/80 px-4 backdrop-blur-sm sm:px-6 md:px-8">
      <div className="flex items-center gap-2">
        <FunctionSquare className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold font-headline text-foreground">
          API Dashboard
        </h1>
      </div>
    </header>
  );
}
