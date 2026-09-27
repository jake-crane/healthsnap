"use client";

import { useState, useTransition } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addResult } from "@/app/dashboard/actions";

type TestType = {
  id: string;
  name: string;
  unit: string;
  category: string;
};

export function AddResultDialog({ testTypes }: { testTypes: TestType[] }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const grouped = testTypes.reduce<Record<string, TestType[]>>((acc, t) => {
    (acc[t.category] ??= []).push(t);
    return acc;
  }, {});

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button>Add result</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a test result</DialogTitle>
        </DialogHeader>
        <form
          id="add-result-form"
          action={(formData) => {
            setError(null);
            startTransition(async () => {
              try {
                await addResult(formData);
                setOpen(false);
              } catch (e) {
                setError(e instanceof Error ? e.message : "Something went wrong");
              }
            });
          }}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="testTypeId">Test</Label>
            <Select name="testTypeId" required>
              <SelectTrigger id="testTypeId" className="w-full">
                <SelectValue placeholder="Select a test" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(grouped).map(([category, items]) => (
                  <div key={category}>
                    <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                      {category}
                    </div>
                    {items.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.name} ({t.unit})
                      </SelectItem>
                    ))}
                  </div>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="value">Value</Label>
            <Input
              id="value"
              name="value"
              type="number"
              step="any"
              required
              placeholder="e.g. 95"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="takenOn">Date taken</Label>
            <Input
              id="takenOn"
              name="takenOn"
              type="date"
              required
              defaultValue={new Date().toISOString().slice(0, 10)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Input id="notes" name="notes" placeholder="Fasting, lab name, etc." />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}
        </form>
        <DialogFooter>
          <Button
            type="submit"
            form="add-result-form"
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save result"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
