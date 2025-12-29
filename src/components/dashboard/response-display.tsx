"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Loader2 } from "lucide-react";
import { format } from 'date-fns';

interface ResponseDisplayProps {
  loading: boolean;
  error: string | null;
  data: any | null;
  timestamp: Date | null;
}

export function ResponseDisplay({ loading, error, data, timestamp }: ResponseDisplayProps) {
  if (loading) {
    return (
      <div className="flex min-h-[150px] items-center justify-center rounded-md border bg-muted/50 p-8 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <Terminal className="h-4 w-4" />
        <AlertTitle>API Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }
  
  const content = data 
    ? JSON.stringify(data, null, 2)
    : "The response from the API will be displayed here.";

  const textColor = data ? "text-foreground" : "text-muted-foreground";

  return (
    <div className="relative flex-grow rounded-md border bg-muted/50 min-h-[150px]">
      <pre className={`w-full overflow-x-auto p-4 text-sm font-code ${textColor}`}>
        <code>{content}</code>
      </pre>
      {timestamp && (
        <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
          {format(timestamp, 'Pp')}
        </div>
      )}
    </div>
  );
}
