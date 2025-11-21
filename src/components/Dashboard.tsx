import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
const Dashboard = () => {
  return (
    <div className="p-4">
      <Card className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-1">
            <ArrowUpRight size={24} />
            Total Expenses
          </CardTitle>
          <CardDescription></CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>
        <div className="space-2">
          <CardContent>
            <p>0/-</p>
          </CardContent>
          <CardFooter className="text-sm">
            <p>0 transactions</p>
          </CardFooter>
        </div>
      </Card>
    </div>
  );
};
export default Dashboard;
