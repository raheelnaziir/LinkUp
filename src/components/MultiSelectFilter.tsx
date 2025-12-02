import { useState, useRef, useEffect } from "react";
import { X, Check, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";

interface MultiSelectFilterProps {
  label: string;
  options: { value: string; label: string }[];
  selectedValues: string[];
  onValuesChange: (values: string[]) => void;
}

export function MultiSelectFilter({
  label,
  options,
  selectedValues,
  onValuesChange,
}: MultiSelectFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggleOption = (value: string) => {
    if (selectedValues.includes(value)) {
      onValuesChange(selectedValues.filter((v) => v !== value));
    } else {
      onValuesChange([...selectedValues, value]);
    }
  };

  const handleSelectAll = () => {
    onValuesChange(options.map((opt) => opt.value));
  };

  const handleClearAll = () => {
    onValuesChange([]);
  };

  const removeValue = (value: string) => {
    onValuesChange(selectedValues.filter((v) => v !== value));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-11 px-4 rounded-xl border-2 transition-all flex items-center justify-between bg-input-background ${
          selectedValues.length > 0
            ? "border-primary/50 shadow-sm"
            : "border-border hover:border-primary/30"
        }`}
      >
        <div className="flex items-center gap-2 flex-1 overflow-hidden">
          {selectedValues.length === 0 ? (
            <span className="text-muted-foreground text-sm">{label}</span>
          ) : (
            <div className="flex items-center gap-1 flex-wrap">
              {selectedValues.slice(0, 2).map((value) => {
                const option = options.find((opt) => opt.value === value);
                return (
                  <Badge
                    key={value}
                    variant="secondary"
                    className="rounded-md text-xs px-2 py-0.5 flex items-center gap-1"
                  >
                    {option?.label}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeValue(value);
                      }}
                    />
                  </Badge>
                );
              })}
              {selectedValues.length > 2 && (
                <span className="text-xs text-muted-foreground">
                  +{selectedValues.length - 2} more
                </span>
              )}
            </div>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-card border-2 border-border rounded-xl shadow-xl max-h-80 overflow-y-auto">
          <div className="p-2 border-b border-border flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={handleSelectAll}
              className="flex-1 text-xs rounded-lg h-8"
            >
              Select All
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleClearAll}
              className="flex-1 text-xs rounded-lg h-8"
            >
              Clear All
            </Button>
          </div>
          <div className="p-2 space-y-1">
            {options.map((option) => {
              const isSelected = selectedValues.includes(option.value);
              return (
                <label
                  key={option.value}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                >
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => handleToggleOption(option.value)}
                  />
                  <span className="text-sm flex-1">{option.label}</span>
                  {isSelected && <Check className="w-4 h-4 text-primary" />}
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}