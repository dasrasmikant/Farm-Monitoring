"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface FormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  submitLabel?: string;
  onSubmit?: () => void;
  loading?: boolean;
}

export function FormModal({
  open,
  onOpenChange,
  title,
  description,
  children,
  submitLabel = "Save",
  onSubmit,
  loading = false,
}: FormModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showClose={true} className="rounded-xl border-border sm:max-w-md">
        <DialogHeader className="space-y-1 border-b border-border/60 pb-4">
          <DialogTitle className="text-lg font-semibold">{title}</DialogTitle>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </DialogHeader>
        <div className="py-4">{children}</div>
        {(onSubmit || submitLabel) && (
          <DialogFooter className="gap-2 border-t border-border/60 pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="btn-admin rounded-lg"
            >
              Cancel
            </Button>
            {onSubmit && (
              <Button
                onClick={onSubmit}
                disabled={loading}
                className="btn-admin rounded-lg bg-primary hover:bg-primary/90"
              >
                {submitLabel}
              </Button>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
