import TopBar from "@/components/layout/TopBar";
import ContextHeader from "@/components/layout/ContextHeader";
import WorkspaceLayout from "@/components/layout/WorkspaceLayout";
import SecondaryPanel from "@/components/layout/SecondaryPanel";
import ProofFooter from "@/components/layout/ProofFooter";
import { Button } from "@/components/ui/button";

const PrimaryContent = () => (
  <div className="space-y-3">
    {/* Example cards demonstrating the design system */}
    <div className="rounded-lg border border-border bg-card p-3">
      <h3 className="mb-2">Component Library</h3>
      <p className="max-w-prose text-sm text-muted-foreground mb-3">
        Every component follows strict spacing, typography, and color rules.
        No visual drift. One coherent system.
      </p>
      <div className="flex gap-2 flex-wrap">
        <Button variant="default">Primary Action</Button>
        <Button variant="outline">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    </div>

    <div className="rounded-lg border border-border bg-card p-3">
      <h3 className="mb-2">Input States</h3>
      <div className="space-y-2 max-w-prose">
        <input
          type="text"
          placeholder="Default input"
          className="w-full rounded-md border border-input bg-background px-2 py-[10px] text-sm text-foreground placeholder:text-muted-foreground transition-system focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <input
          type="text"
          placeholder="Another field"
          className="w-full rounded-md border border-input bg-background px-2 py-[10px] text-sm text-foreground placeholder:text-muted-foreground transition-system focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
    </div>

    <div className="rounded-lg border border-border bg-card p-3">
      <h3 className="mb-2">Status Indicators</h3>
      <div className="flex gap-2 flex-wrap">
        <span className="rounded-md bg-success/15 px-2 py-[4px] text-xs font-medium text-success">
          Success
        </span>
        <span className="rounded-md bg-warning/15 px-2 py-[4px] text-xs font-medium text-warning">
          Warning
        </span>
        <span className="rounded-md bg-destructive/15 px-2 py-[4px] text-xs font-medium text-destructive">
          Error
        </span>
        <span className="rounded-md bg-muted px-2 py-[4px] text-xs font-medium text-muted-foreground">
          Neutral
        </span>
      </div>
    </div>

    {/* Empty state example */}
    <div className="rounded-lg border border-dashed border-border bg-card p-5 text-center">
      <p className="text-muted-foreground mb-2">No builds yet</p>
      <Button variant="outline" size="sm">
        Start your first build
      </Button>
    </div>
  </div>
);

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar
        projectName="KodNest Premium Build System"
        currentStep={1}
        totalSteps={5}
        status="In Progress"
      />
      <ContextHeader
        headline="Design System Overview"
        subtext="A calm, intentional, and coherent foundation for building premium software products."
      />
      <WorkspaceLayout
        primary={<PrimaryContent />}
        secondary={
          <SecondaryPanel
            title="Getting Started"
            explanation="Begin by reviewing the component library. Each element follows strict design rules — spacing, color, and typography are all pre-defined."
            prompt="Create a responsive dashboard layout using the KodNest design tokens. Use serif headings, DM Sans body text, and the 8/16/24/40/64 spacing scale."
          />
        }
      />
      <ProofFooter />
    </div>
  );
};

export default Index;
