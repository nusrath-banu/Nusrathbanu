import { useState } from "react";
import { CheckSquare, Square } from "lucide-react";

const checklistItems = [
  "UI Built",
  "Logic Working",
  "Test Passed",
  "Deployed",
];

const ProofFooter = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (item: string) => {
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  return (
    <footer className="border-t border-border px-3 py-2">
      <div className="flex items-center gap-5 flex-wrap">
        {checklistItems.map((item) => (
          <button
            key={item}
            onClick={() => toggle(item)}
            className="flex items-center gap-1 text-sm transition-system hover:text-primary"
          >
            {checked[item] ? (
              <CheckSquare className="h-4 w-4 text-success" />
            ) : (
              <Square className="h-4 w-4 text-muted-foreground" />
            )}
            <span className={checked[item] ? "text-foreground font-medium" : "text-muted-foreground"}>
              {item}
            </span>
          </button>
        ))}
      </div>
    </footer>
  );
};

export default ProofFooter;
