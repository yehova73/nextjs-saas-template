import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <DashboardPageHeader title="Dashboard" />
      <Card>
        <CardContent>
          <p>Hello</p>
        </CardContent>
      </Card>
    </div>
  );
}
