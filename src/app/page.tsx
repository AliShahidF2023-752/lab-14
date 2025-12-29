import { Header } from "@/components/dashboard/header";
import { ApiCard } from "@/components/dashboard/api-card";
import { TicketPricingForm } from "@/components/dashboard/ticket-pricing-form";
import { SumFunctionForm } from "@/components/dashboard/sum-function-form";
import { DollarSign, PlusCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="p-4 sm:p-6 md:p-8">
        <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-2">
          <ApiCard
            title="Dynamic Ticket Pricing"
            description="Calculate ticket prices based on demand and event type."
            icon={<DollarSign className="w-6 h-6 text-muted-foreground" />}
          >
            <TicketPricingForm />
          </ApiCard>
          <ApiCard
            title="Sum Function"
            description="A simple function to add two numbers together."
            icon={<PlusCircle className="w-6 h-6 text-muted-foreground" />}
          >
            <SumFunctionForm />
          </ApiCard>
        </div>
      </main>
    </div>
  );
}
