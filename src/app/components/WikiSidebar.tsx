import { Home, Play, Box, Anchor, FileText, Calculator } from 'lucide-react';

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
}

const sections: Section[] = [
  { id: 'welcome', title: 'Welkom', icon: <Home className="w-5 h-5" /> },
  { id: 'start', title: 'Start de software', icon: <Play className="w-5 h-5" /> },
  { id: 'element', title: 'Stap 1 – Element Tab', icon: <Box className="w-5 h-5" /> },
  { id: 'ankerplaat', title: 'Stap 2 – Ankerplaat Tab', icon: <Box className="w-5 h-5" /> },
  { id: 'ankers', title: 'Stap 3 – Ankers Tab', icon: <Anchor className="w-5 h-5" /> },
  { id: 'crc', title: 'CRC-Klasse Calculator', icon: <Calculator className="w-5 h-5" /> },
  { id: 'rapport', title: 'Stap 4 – Rapport Tab', icon: <FileText className="w-5 h-5" /> },
];

interface WikiSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function WikiSidebar({ activeSection, onSectionChange }: WikiSidebarProps) {
  return (
    <aside className="w-64 border-r border-border bg-sidebar overflow-y-auto">
      <nav className="p-4">
        <h2 className="text-xs uppercase tracking-wide text-muted-foreground mb-4 px-3">
          Inhoudsopgave
        </h2>
        <ul className="space-y-1">
          {sections.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => onSectionChange(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded transition-colors text-sm ${
                  activeSection === section.id
                    ? 'bg-primary text-primary-foreground font-medium'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                {section.icon}
                <span>{section.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
