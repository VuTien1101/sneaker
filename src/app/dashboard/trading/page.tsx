import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui";

export default function Trading() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="font-heading font-bold text-3xl mb-2">Trading</h2>
          <p className="text-stardust">
            Execute trades with advanced tools and real-time data.
          </p>
        </div>

        <Card className="p-8">
          <CardHeader>
            <CardTitle>Trading Terminal</CardTitle>
            <CardDescription>
              Professional trading interface coming soon
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-96 bg-black/40 rounded-lg border border-white/5 flex items-center justify-center">
              <p className="text-stardust text-center">
                Advanced trading terminal with real-time charts, order books,
                and execution tools
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
