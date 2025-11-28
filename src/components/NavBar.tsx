import { Outlet, Link, useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { BarChart3, LayoutDashboard, Receipt, Wallet } from "lucide-react";

const Layout = () => {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-gray-50 py-none">
      <div className="mx-auto py-none">
        <Card className="max-w-full rounded-none py-none">
          <div className="px-4 sm:px-8 md:px-16 lg:px-32 py-2 sm:py-1 md:py-0.5 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Wallet className="h-4 w-4 text-white" />
              </div>
              <h1 className="text-sm sm:text-base font-semibold text-tranparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
                Expense Tracker
              </h1>
            </div>
            <NavigationMenu>
              <NavigationMenuList className="flex-col sm:flex-row gap-2">
                <NavigationMenuItem>
                  <Link to="/">
                    <NavigationMenuLink
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-sm ${
                        location.pathname === "/"
                          ? "bg-purple-100 text-purple-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="flex justify-between items-center gap-1 sm:gap-2">
                        <LayoutDashboard
                          className={`h-4 w-4 ${
                            location.pathname === "/"
                              ? "text-purple-600"
                              : "text-gray-700"
                          }`}
                        />
                        <span className="hidden sm:inline">Dashboard</span>
                      </span>
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link to="/transactions">
                    <NavigationMenuLink
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-sm ${
                        location.pathname === "/transactions"
                          ? "bg-purple-100 text-purple-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="flex justify-between items-center gap-1 sm:gap-2">
                        <Receipt
                          className={`h-4 w-4 ${
                            location.pathname === "/transactions"
                              ? "text-purple-600"
                              : "text-gray-700"
                          }`}
                        />
                        <span className="hidden sm:inline">Transactions</span>
                      </span>
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link to="/analytics">
                    <NavigationMenuLink
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-sm ${
                        location.pathname === "/analytics"
                          ? "bg-purple-100 text-purple-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="flex justify-between items-center gap-1 sm:gap-2">
                        <BarChart3
                          className={`h-4 w-4 ${
                            location.pathname === "/"
                              ? "text-purple-600"
                              : "text-gray-700"
                          }`}
                        />
                        <span className="hidden sm:inline">Analytics</span>
                      </span>
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </Card>
        <Outlet />
      </div>
    </div>
  );
};
export default Layout;
