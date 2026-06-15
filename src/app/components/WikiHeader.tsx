import { BookOpen } from 'lucide-react';
import Logo from '../../imports/vdb-full_logo.png';

export function WikiHeader() {
  return (
    <header className="border-b border-border bg-card px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl">ConFixx® Software</h1>
            <p className="text-sm text-muted-foreground">Quick Start Guide</p>
          </div>
        </div>
        <img src={Logo} alt="Van der Blij" className="h-16" />
      </div>
    </header>
  );
}
