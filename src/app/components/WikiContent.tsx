import { ImageWithFallback } from './figma/ImageWithFallback';
import { AlertCircle, ExternalLink, Download, Mail } from 'lucide-react';
import Screenshot1 from '../../imports/Screenshot_2026-05-18_at_10.10.45.png';
import Screenshot2 from '../../imports/Screenshot_2026-06-15_at_13.00.37.png';
import Screenshot3 from '../../imports/Screenshot_2026-05-18_at_10.14.37.png';
import Screenshot4 from '../../imports/Screenshot_2026-05-18_at_10.15.58.png';
import Screenshot5 from '../../imports/Screenshot_2026-05-18_at_10.18.52.png';
import Screenshot6 from '../../imports/Screenshot_6.png';
import Screenshot7 from '../../imports/Screenshot_7.png';
import Screenshot8 from '../../imports/Screenshot_8.png';
import Screenshot9 from '../../imports/Screenshot_2026-05-18_at_10.21.29.png';
import Screenshot10 from '../../imports/Screenshot_10.png';
import Screenshot11 from '../../imports/Screenshot_2026-06-15_at_13.06.47.png';
import Screenshot12 from '../../imports/Screenshot_2026-06-15_at_13.08.00.png';

interface WikiContentProps {
  activeSection: string;
}

export function WikiContent({ activeSection }: WikiContentProps) {
  const renderContent = () => {
    switch (activeSection) {
      case 'welcome':
        return <WelcomeSection />;
      case 'features':
        return <FeaturesSection />;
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
        <h1>Welcome!</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="text-lg leading-relaxed">
        Thank you for taking the time to be part of the <strong>Beta Test Team</strong> for the new
        Van der Blij Blije Berekening ConFixx® software!
      </p>

      <p className="leading-relaxed">
        This software is designed to guide you step by step through the required inputs,
        so you can reach a result as efficiently and easily as possible.
      </p>

      <p className="leading-relaxed">
        Below you will find a brief quick start guide to help you navigate through the process smoothly.
        If you encounter a bug or find that functionality is missing, click the <strong>'Feedback'</strong> button
        in the bottom right of the screen and let us know!
      </p>

      <div className="bg-accent border-l-4 border-primary rounded p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm">
            <strong>Tip:</strong> Use the navigation on the left to quickly switch between the different sections.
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
          Screenshot 1: ConFixx® Software overview with Feedback button
        </div>
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <div className="space-y-8">
      <div>
        <h1>Feature List & Planned Updates</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        Below is an overview of features currently available in ConFixx® and the updates planned for upcoming releases.
        As this is a beta version, your feedback directly shapes the roadmap.
      </p>

      {/* Current features */}
      <div>
        <h2 className="mb-4">Current Features</h2>
        <div className="space-y-3">
          {[
            { label: 'Element Tab', desc: 'Define concrete element geometry and applied forces with an interactive 3D model.' },
            { label: 'Infinite Edge Mode', desc: 'Activate edge-distance independence per side directly on the 3D model.' },
            { label: 'Anchor Plate Tab', desc: 'Configure anchor plate dimensions and properties in the 3D environment.' },
            { label: 'Anchors Tab', desc: 'Browse all available anchors with feasibility status and failure mode breakdown.' },
            { label: 'System Dropdown', desc: 'Switch between anchor variants/systems without leaving the Anchors tab.' },
            { label: 'Live Recalculation', desc: 'Instantly re-check compliance when input values are modified after anchor selection.' },
            { label: 'CRC Class Calculator', desc: 'External tool for determining the correct corrosion resistance class for your situation.' },
            { label: 'Report Tab', desc: 'Generate a full calculation report and download the ConFixx® ETA and user manual.' },
            { label: 'Feedback Button', desc: 'Submit bug reports and feature requests from within the application.' },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-3 p-3 rounded border border-border bg-card">
              <div className="mt-0.5 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Planned updates */}
      <div>
        <h2 className="mb-4">Planned Updates</h2>
        <div className="space-y-3">
          {[
            { label: 'Multi-Anchor Configurations', desc: 'Multiple anchor selection (1, 2 and 4 anchors) with additional force effect reporting.' },
            { label: 'Tooltip Popup Buttons', desc: 'Additional information on inputs, factors and effects integrated into the UI of the software.' },
            { label: 'Additional Anchor Families', desc: 'Expanded product database with more anchor types.' },
            { label: 'Wapening tegen splijten & Randwapening', desc: 'Option to add splitting reinforcement and edge reinforcement. Reinforcement factors can be directly included in force calculations.' },
            { label: 'Additional Interface Languages', desc: 'Interface available in additional languages beyond Dutch. English to be added before full launch.' },
            { label: 'Expanded Reporting', desc: 'An option to request an expanded calculation report.' },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-3 p-3 rounded border border-border bg-card">
              <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-accent border-l-4 border-primary rounded p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <p className="text-sm">
          <strong>Note:</strong> Planned updates are subject to change based on beta feedback and development priorities.
          Use the <strong>Feedback</strong> button to vote for features or suggest new ones.
        </p>
      </div>
    </div>
  );
}

function StartSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Launch the Software</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        To use the ConFixx® software, navigate to:
      </p>

      <a
        href="https://blijeberekening.vanderblij.nl/EASConfixx"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded hover:opacity-90 transition-opacity font-medium"
      >
        <ExternalLink className="w-5 h-5" />
        blijeberekening.vanderblij.nl/EASConfixx
      </a>

      <div className="bg-accent border-l-4 border-primary rounded p-4">
        <p className="text-sm">
          After opening the link, you will be automatically redirected to the ConFixx® software interface.
        </p>
      </div>
    </div>
  );
}

function ElementSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Step 1 – Element Tab</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        In the <strong>Element tab</strong>, the forces acting on the concrete element and the dimensions
        of the element itself are entered directly on the interactive 3D model. Additional concrete
        factors — such as strength class and condition — can be filled in using the input fields in
        the tab on the side.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot2}
          alt="Element Tab Interface"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 2: Element Tab — forces and dimensions entered directly on the 3D model
        </div>
      </div>

      <div className="bg-accent border-l-4 border-primary rounded p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm"><strong>Tip:</strong></p>
          <ul className="text-sm space-y-1 mt-2 ml-4 list-disc">
            <li>You can adjust the element specifications directly in the interactive model.</li>
            <li>You can also activate <strong>Infinite Edge Mode</strong> by clicking on the sides of the element.</li>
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
          Screenshot 3: Interactive 3D model with Infinite Edge Mode
        </div>
      </div>
    </div>
  );
}

function AnkerplaatSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Step 2 – Anchor Plate Tab</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        In the <strong>Anchor Plate tab</strong>, you can adjust the anchor plate specifications,
        again directly in the 3D model.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot4}
          alt="Anchor Plate Tab 3D Model"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 4: Anchor Plate Tab with 3D model
        </div>
      </div>

      <p className="leading-relaxed">
        Additional data can be entered using the input fields next to the model.
      </p>
    </div>
  );
}

function AnkersSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Step 3 – Anchors Tab</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        When you click on the <strong>Anchors tab</strong>, an overview appears showing the feasibility
        and failure modes of all available anchors.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot5}
          alt="Anchors Overview"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 5: Overview of available anchors
        </div>
      </div>

      <div className="bg-accent border-l-4 border-primary rounded p-4">
        <h3>Selecting a different variant</h3>
        <p className="text-sm mt-2">
          Want to select a different variant? Use the <strong>dropdown menu</strong> next to{' '}
          <em>System</em> to choose a different option.
        </p>
      </div>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot6}
          alt="System Dropdown"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 6: System dropdown menu
        </div>
      </div>

      <div className="space-y-4">
        <h3>Selecting an anchor:</h3>
        <ol className="space-y-3 ml-6 list-decimal">
          <li className="leading-relaxed">
            Click on the desired row in the overview.
            <div className="rounded overflow-hidden border border-border shadow-sm mt-3">
              <img
                src={Screenshot7}
                alt="Anchor Selection"
                className="w-full max-h-[300px] object-contain"
              />
              <div className="p-2 bg-muted text-xs text-muted-foreground text-center">
                Screenshot 7: Select desired anchor
              </div>
            </div>
          </li>
          <li className="leading-relaxed">
            Then click <strong>'Select Anchor'</strong>.
            <div className="rounded overflow-hidden border border-border shadow-sm mt-3">
              <img
                src={Screenshot8}
                alt="Select Anchor Button"
                className="w-full max-h-[300px] object-contain"
              />
              <div className="p-2 bg-muted text-xs text-muted-foreground text-center">
                Screenshot 8: 'Select Anchor' button
              </div>
            </div>
          </li>
        </ol>
      </div>

      <p className="leading-relaxed">
        On the right side of the screen, a detailed overview of the failure modes of the selected anchor will now appear.
      </p>

      <p className="leading-relaxed">
        You can then make changes to the input data to immediately verify whether the selected anchor still meets the requirements.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot9}
          alt="Failure Modes Overview"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 9: Detailed failure modes overview
        </div>
      </div>
    </div>
  );
}

function CRCSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Additional Information: CRC Class Calculator</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        Need additional information about corrosion classes?
      </p>

      <p className="leading-relaxed">
        Go directly to our <strong>CRC Class Calculator</strong> to determine which variant is suitable
        for your situation.
      </p>

      <a
        href="https://vanderblij.nl/software/crc-calculator/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded hover:opacity-90 transition-opacity font-medium"
      >
        <ExternalLink className="w-5 h-5" />
        Open CRC Class Calculator
      </a>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot10}
          alt="CRC Class Calculator"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 10: CRC Class Calculator interface
        </div>
      </div>
    </div>
  );
}

function RapportSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Step 4 – Report Tab</h1>
        <div className="h-1 w-24 bg-primary mt-2 rounded" />
      </div>

      <p className="leading-relaxed">
        When you are satisfied with your selection, go to the <strong>Report tab</strong> to generate a complete
        report including calculations.
      </p>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot11}
          alt="Report Tab"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 11: Report Tab overview
        </div>
      </div>

      <div className="bg-accent border-l-4 border-primary rounded p-4">
        <h3 className="flex items-center gap-2">
          <Download className="w-5 h-5" />
          Available downloads:
        </h3>
        <ul className="mt-3 space-y-2 ml-6 list-disc">
          <li>The ConFixx® ETA</li>
          <li>The user manual</li>
        </ul>
      </div>

      <div className="rounded overflow-hidden border border-border shadow-sm">
        <img
          src={Screenshot12}
          alt="Download Options"
          className="w-full max-h-[300px] object-contain"
        />
        <div className="p-3 bg-muted text-xs text-muted-foreground text-center">
          Screenshot 12: Download options in Report Tab
        </div>
      </div>

    </div>
  );
}
