import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Filter, X } from "lucide-react";

export interface FilterConfig {
  id: string;
  label: string;
  type: "text" | "select" | "number" | "date";
  options?: { value: string; label: string }[];
}

export interface FilterValue {
  id: string;
  value: string | number;
  label: string;
}

interface AdvancedFilterProps {
  filters: FilterConfig[];
  values: FilterValue[];
  onChange: (values: FilterValue[]) => void;
  onReset: () => void;
}

export function AdvancedFilter({
  filters,
  values,
  onChange,
  onReset,
}: AdvancedFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempValues, setTempValues] = useState<FilterValue[]>(values);

  const handleValueChange = (filterId: string, value: string | number) => {
    const filter = filters.find((f) => f.id === filterId);
    if (!filter) return;

    const newValues = tempValues.filter((v) => v.id !== filterId);
    if (value) {
      newValues.push({
        id: filterId,
        value,
        label: `${filter.label}: ${value}`,
      });
    }
    setTempValues(newValues);
  };

  const handleApply = () => {
    onChange(tempValues);
    setIsOpen(false);
  };

  const handleReset = () => {
    setTempValues([]);
    onReset();
  };

  const removeFilter = (filterId: string) => {
    const newValues = values.filter((v) => v.id !== filterId);
    onChange(newValues);
  };

  const activeFiltersCount = values.length;

  return (
    <div className="flex items-center gap-2">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-1">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Advanced Filters</SheetTitle>
            <SheetDescription>
              Apply filters to refine your search results
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-4 py-6">
            {filters.map((filter) => (
              <div key={filter.id} className="space-y-2">
                <Label htmlFor={filter.id}>{filter.label}</Label>
                {filter.type === "text" && (
                  <Input
                    id={filter.id}
                    placeholder={`Enter ${filter.label.toLowerCase()}`}
                    value={
                      tempValues.find((v) => v.id === filter.id)?.value || ""
                    }
                    onChange={(e) =>
                      handleValueChange(filter.id, e.target.value)
                    }
                  />
                )}
                {filter.type === "number" && (
                  <Input
                    id={filter.id}
                    type="number"
                    placeholder={`Enter ${filter.label.toLowerCase()}`}
                    value={
                      tempValues.find((v) => v.id === filter.id)?.value || ""
                    }
                    onChange={(e) =>
                      handleValueChange(filter.id, e.target.value)
                    }
                  />
                )}
                {filter.type === "select" && filter.options && (
                  <Select
                    value={
                      tempValues.find((v) => v.id === filter.id)?.value as
                        | string
                        | undefined
                    }
                    onValueChange={(value) =>
                      handleValueChange(filter.id, value)
                    }
                  >
                    <SelectTrigger id={filter.id}>
                      <SelectValue placeholder={`Select ${filter.label.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {filter.options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {filter.type === "date" && (
                  <Input
                    id={filter.id}
                    type="date"
                    value={
                      tempValues.find((v) => v.id === filter.id)?.value || ""
                    }
                    onChange={(e) =>
                      handleValueChange(filter.id, e.target.value)
                    }
                  />
                )}
              </div>
            ))}
          </div>

          <SheetFooter>
            <Button variant="outline" onClick={handleReset}>
              Reset All
            </Button>
            <Button onClick={handleApply}>Apply Filters</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Active Filters Display */}
      {values.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {values.map((filter) => (
            <Badge key={filter.id} variant="secondary" className="gap-1">
              {filter.label}
              <button
                onClick={() => removeFilter(filter.id)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}

