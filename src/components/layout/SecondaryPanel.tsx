import { Button } from "@/components/ui/button";
import { Copy, ExternalLink, CheckCircle, AlertCircle, Camera } from "lucide-react";

interface SecondaryPanelProps {
  title: string;
  explanation: string;
  prompt: string;
}

const SecondaryPanel = ({ title, explanation, prompt }: SecondaryPanelProps) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-3 space-y-3">
      <div>
        <h3 className="mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{explanation}</p>
      </div>

      <div className="rounded-md border border-border bg-muted p-2">
        <pre className="whitespace-pre-wrap text-sm text-foreground font-sans leading-relaxed">
          {prompt}
        </pre>
      </div>

      <div className="flex flex-wrap gap-1">
        <Button size="sm" variant="outline" onClick={handleCopy}>
          <Copy /> Copy
        </Button>
        <Button size="sm" variant="default">
          <ExternalLink /> Build in Lovable
        </Button>
      </div>

      <div className="flex flex-wrap gap-1 border-t border-border pt-2">
        <Button size="sm" variant="success">
          <CheckCircle /> It Worked
        </Button>
        <Button size="sm" variant="destructive">
          <AlertCircle /> Error
        </Button>
        <Button size="sm" variant="outline">
          <Camera /> Add Screenshot
        </Button>
      </div>
    </div>
  );
};

export default SecondaryPanel;
