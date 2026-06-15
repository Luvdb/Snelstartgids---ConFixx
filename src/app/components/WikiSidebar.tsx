import { Home, Play, Box, Anchor, FileText, Calculator, List } from 'lucide-react';

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
}

const sections: Section[] = [
  { id: 'welcome', title: 'Welcome', icon: <Home className="w-5 h-5" /> },
  { id: 'features', title: 'Feature List & Updates', icon: <List className="w-5 h-5" /> },
  { id: 'start', title: 'Launch the Software', icon: <Play className="w-5 h-5" /> },
  { id: 'element', title: 'Step 1 – Element Tab', icon: <Box className="w-5 h-5" /> },
  { id: 'ankerplaat', title: 'Step 2 – Anchor Plate Tab', icon: <Box className="w-5 h-5" /> },
  { id: 'ankers', title: 'Step 3 – Anchors Tab', icon: <Anchor className="w-5 h-5" /> },
  { id: 'crc', title: 'CRC Class Calculator', icon: <Calculator className="w-5 h-5" /> },
  { id: 'rapport', title: 'Step 4 – Report Tab', icon: <FileText className="w-5 h-5" /> },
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
          Table of Contents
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
