"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ResponseDisplay } from "./response-display";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";

const formSchema = z.object({
  basePrice: z.coerce.number().min(1, "Base price must be at least 1."),
  demand: z.coerce.number().min(0.1, "Demand factor must be positive.").max(5, "Demand factor cannot exceed 5."),
  daysUntilEvent: z.coerce.number().int().min(0, "Days must be a positive number."),
});

type FormData = z.infer<typeof formSchema>;

export function TicketPricingForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<any | null>(null);
  const [timestamp, setTimestamp] = useState<Date | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      basePrice: 100,
      demand: 1.5,
      daysUntilEvent: 15,
    },
  });

  async function onSubmit(values: FormData) {
    setLoading(true);
    setError(null);
    setResponse(null);
    setTimestamp(null);

    const url = new URL(
      "https://faas-blr1-8177d592.doserverless.co/api/v1/web/fn-efde7da4-9cf7-4aad-9f2f-8d5afd503964/default/dynamic-ticket-pricing"
    );

    try {
      const res = await fetch(url.toString(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      setTimestamp(new Date());

      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }
      setResponse(data);
    } catch (e: any) {
      setError(e.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-full space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="basePrice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Base Price ($)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="demand"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Demand Factor</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="daysUntilEvent"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Days Until Event</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={loading}>
            Calculate Price
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>
        <Separator />
        <div className="flex-grow flex flex-col space-y-2">
          <FormLabel>API Response</FormLabel>
          <ResponseDisplay loading={loading} error={error} data={response} timestamp={timestamp} />
        </div>
      </Form>
    </div>
  );
}
