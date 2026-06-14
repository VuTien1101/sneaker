import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui";

export default function Portfolio() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="font-heading font-bold text-3xl mb-2">Portfolio</h2>
          <p className="text-stardust">
            Manage and monitor your digital assets.
          </p>
        </div>

        <Card className="p-8">
          <CardHeader>
            <CardTitle>Your Holdings</CardTitle>
            <CardDescription>
              Asset allocation and performance tracking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-96 bg-black/40 rounded-lg border border-white/5 flex items-center justify-center">
              <p className="text-stardust text-center">
                Portfolio overview and asset management interface
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
