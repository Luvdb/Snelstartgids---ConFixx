import { useState } from 'react';
import { WikiHeader } from './components/WikiHeader';
import { WikiSidebar } from './components/WikiSidebar';
import { WikiContent } from './components/WikiContent';
import { FeedbackButton } from './components/FeedbackButton';

export default function App() {
  const [activeSection, setActiveSection] = useState('welcome');

  return (
    <div className="size-full flex flex-col bg-background">
      <WikiHeader />
      <div className="flex flex-1 overflow-hidden">
        <WikiSidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <WikiContent activeSection={activeSection} />
      </div>
      <FeedbackButton />
    </div>
  );
}