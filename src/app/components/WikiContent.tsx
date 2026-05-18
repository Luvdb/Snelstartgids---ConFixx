import { ImageWithFallback } from './figma/ImageWithFallback';
import { AlertCircle, ExternalLink, Download, Mail } from 'lucide-react';
import Screenshot1 from '../../imports/Screenshot_2026-05-18_at_10.10.45.png';
import Screenshot2 from '../../imports/Screenshot_2.png';
import Screenshot3 from '../../imports/Screenshot_2026-05-18_at_10.14.37.png';
import Screenshot4 from '../../imports/Screenshot_2026-05-18_at_10.15.58.png';
import Screenshot5 from '../../imports/Screenshot_2026-05-18_at_10.18.52.png';
import Screenshot6 from '../../imports/Screenshot_6.png';
import Screenshot7 from '../../imports/Screenshot_7.png';
import Screenshot8 from '../../imports/Screenshot_8.png';
import Screenshot9 from '../../imports/Screenshot_2026-05-18_at_10.21.29.png';
import Screenshot10 from '../../imports/Screenshot_10.png';
import Screenshot11 from '../../imports/Screenshot_11.png';
import Screenshot12 from '../../imports/Screenshot_12.png';

interface WikiContentProps {
  activeSection: string;
}

export function WikiContent({ activeSection }: WikiContentProps) {
  const renderContent = () => {
    switch (activeSection) {
      case 'welcome':
        return <WelcomeSection />;
      case 'start':
        return <StartSection />;
      case 'element':
        return <ElementSection />;
      case 'ankerplaat':
        return <AnkerplaatSection />;
      case 'ankers':
        return <AnkersSection />;
      case 'crc':
        return <CRCSection />;
      case 'rapport':
        return <RapportSection />;
      default:
        return <WelcomeSection />;
    }
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-8">
        {renderContent()}
      </div>
    </main>
  );
}

function WelcomeSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Welkom!</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="text-lg leading-relaxed">
        Bedankt dat u de tijd neemt om deel uit te maken van het <strong>Beta Testteam</strong> van de nieuwe
        Van der Blij Blije Berekening ConFixx® software!
      </p>

      <p className="leading-relaxed">
        Deze software is ontworpen om u stap voor stap door de benodigde invoer te begeleiden,
        zodat u zo efficiënt en eenvoudig mogelijk tot een resultaat komt.
      </p>

      <p className="leading-relaxed">
        Hieronder vindt u een korte snelstartgids om soepel door het proces te navigeren.
        Mocht u tijdens het gebruik een bug tegenkomen of functionaliteiten missen, klik dan op
        de knop <strong>'Feedback'</strong> rechtsonder in het scherm en laat het ons weten!
      </p>

      <div className="bg-accent border-l-4 border-primary rounded p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm">
            <strong>Tip:</strong> Gebruik de navigatie aan de linkerkant om snel tussen de verschillende
            secties te schakelen.
          </p>
        </div>
      </div>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot1}
          alt="ConFixx® Software Interface"
          className="w-full max-h-[250px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 1: ConFixx® Software overzicht met Feedback knop
        </div>
      </div>
    </div>
  );
}

function StartSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Start de software</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        Om de ConFixx® software te gebruiken, gaat u naar:
      </p>

      <a
        href="https://dev-blijeberekening.vanderblij.nl/EASConfixx"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded hover:opacity-90 transition-opacity font-medium"
      >
        <ExternalLink className="w-5 h-5" />
        dev-blijeberekening.vanderblij.nl/EASConfixx
      </a>

      <div className="bg-accent border-l-4 border-primary rounded p-4">
        <p className="text-sm">
          Na het openen van de link wordt u automatisch doorgestuurd naar de ConFixx® software interface.
        </p>
      </div>
    </div>
  );
}

function ElementSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Stap 1 – Element Tab</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        Vul in de <strong>Element-tab</strong> alle variabelen in die relevant zijn voor het betonelement,
        evenals de krachten die op het element werken.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot2}
          alt="Element Tab Interface"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 2: Element Tab met invoervelden
        </div>
      </div>

      <div className="bg-accent border-l-4 border-primary rounded p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm"><strong>Tip:</strong></p>
          <ul className="text-sm space-y-1 mt-2 ml-4 list-disc">
            <li>U kunt de specificaties van het element direct aanpassen in het interactieve model.</li>
            <li>Daarnaast kunt u de <strong>Infinite Edge Mode</strong> activeren door op de zijdes van het element te klikken.</li>
          </ul>
        </div>
      </div>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot3}
          alt="Interactive 3D Model"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 3: Interactief 3D model met Infinite Edge Mode
        </div>
      </div>
    </div>
  );
}

function AnkerplaatSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Stap 2 – Ankerplaat Tab</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        In de <strong>Ankerplaat-tab</strong> kunt u de specificaties van de ankerplaat aanpassen,
        wederom direct in het 3D-model.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot4}
          alt="Ankerplaat Tab 3D Model"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 4: Ankerplaat Tab met 3D model
        </div>
      </div>

      <p className="leading-relaxed">
        Aanvullende gegevens kunnen worden ingevuld via de invoervelden naast het model.
      </p>
    </div>
  );
}

function AnkersSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Stap 3 – Ankers Tab</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        Wanneer u op de <strong>Ankers-tab</strong> klikt, verschijnt een overzicht met de haalbaarheid
        en bezwijkmechanismen (fail modes) van alle beschikbare ankers.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot5}
          alt="Ankers Overview"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 5: Overzicht beschikbare ankers
        </div>
      </div>

      <div className="bg-accent border-l-4 border-primary rounded p-4">
        <h3>Andere uitvoering selecteren</h3>
        <p className="text-sm mt-2">
          Wilt u een andere uitvoering selecteren? Gebruik dan het <strong>dropdownmenu</strong> naast {' '}
          <em>Systeem</em> om een andere uitvoering te kiezen.
        </p>
      </div>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot6}
          alt="Systeem Dropdown"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 6: Systeem dropdown menu
        </div>
      </div>

      <div className="space-y-4">
        <h3>Een anker selecteren:</h3>
        <ol className="space-y-3 ml-6 list-decimal">
          <li className="leading-relaxed">
            Klik op de gewenste rij in het overzicht.
            <div className="rounded overflow-hidden border border-border shadow-sm mt-3">
              <img
                src={Screenshot7}
                alt="Anker Selectie"
                className="w-full max-h-[300px] object-contain"
              />
              <div className="p-2 bg-muted text-xs text-muted-foreground text-center">
                Screenshot 7: Selecteer gewenste anker
              </div>
            </div>
          </li>
          <li className="leading-relaxed">
            Klik vervolgens op <strong>'Anker Kiezen'</strong>.
            <div className="rounded overflow-hidden border border-border shadow-sm mt-3">
              <img
                src={Screenshot8}
                alt="Anker Kiezen Button"
                className="w-full max-h-[300px] object-contain"
              />
              <div className="p-2 bg-muted text-xs text-muted-foreground text-center">
                Screenshot 8: 'Anker Kiezen' knop
              </div>
            </div>
          </li>
        </ol>
      </div>

      <p className="leading-relaxed">
        Aan de rechterzijde van het scherm verschijnt nu een uitgebreid overzicht van de bezwijkmechanismen
        van het geselecteerde anker.
      </p>

      <p className="leading-relaxed">
        U kunt vervolgens wijzigingen aanbrengen aan de inputgegevens om direct te controleren
        of het geselecteerde anker nog steeds voldoet.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot9}
          alt="Bezwijkmechanismen Overzicht"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 9: Uitgebreid overzicht bezwijkmechanismen
        </div>
      </div>
    </div>
  );
}

function CRCSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Extra informatie: CRC-Klasse Calculator</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        Extra informatie nodig over corrosieklassen?
      </p>

      <p className="leading-relaxed">
        Ga direct naar onze <strong>CRC-Klasse Calculator</strong> om te bepalen welke uitvoering geschikt
        is voor uw situatie.
      </p>

      <a
        href="https://vanderblij.nl/software/crc-calculator/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded hover:opacity-90 transition-opacity font-medium"
      >
        <ExternalLink className="w-5 h-5" />
        Open CRC-Klasse Calculator
      </a>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot10}
          alt="CRC-Klasse Calculator"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 10: CRC-Klasse Calculator interface
        </div>
      </div>
    </div>
  );
}

function RapportSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Stap 4 – Rapport Tab</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        Wanneer u tevreden bent met uw selectie, gaat u naar de <strong>Rapport-tab</strong> om een volledig
        rapport inclusief berekeningen te genereren.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot11}
          alt="Rapport Tab"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 11: Rapport Tab overzicht
        </div>
      </div>

      <div className="bg-accent border-l-4 border-primary rounded p-4">
        <h3 className="flex items-center gap-2">
          <Download className="w-5 h-5" />
          Downloads beschikbaar:
        </h3>
        <ul className="mt-3 space-y-2 ml-6 list-disc">
          <li>De ConFixx® ETA</li>
          <li>De gebruiksaanwijzing</li>
        </ul>
      </div>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot12}
          alt="Download Opties"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 12: Download opties in Rapport Tab
        </div>
      </div>

      <div className="bg-accent border-l-4 border-primary rounded p-6 mt-8">
        <h3 className="flex items-center gap-2">
          <Mail className="w-6 h-6 text-primary" />
          Extra Controle Nodig?
        </h3>
        <p className="mt-3 leading-relaxed">
          Wilt u extra bevestiging van uw berekening?
        </p>
        <p className="mt-2 leading-relaxed">
          Stuur dan het rapport samen met uw contactgegevens naar één van onze engineers.
          Zij zullen het rapport controleren en waar nodig aanvullende ondersteuning bieden.
        </p>
      </div>
    </div>
  );
}
