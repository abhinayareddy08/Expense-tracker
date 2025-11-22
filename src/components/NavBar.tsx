import { Outlet, Link, useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { LayoutDashboard, Receipt, Wallet } from "lucide-react";

const Layout = () => {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-gray-50 py-none">
      <div className="mx-auto py-none">
        <Card className="max-w-full rounded-none py-none">
          <div className="px-32 py-0.5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">
                  <Wallet />
                </span>
              </div>
              <h1 className="font-semibold text-tranparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
                Expense Tracker
              </h1>
            </div>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link to="/">
                    <NavigationMenuLink
                      className={`px-4 py-2 rounded-md ${
                        location.pathname === "/"
                          ? "bg-purple-100 text-purple-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="flex justify-between items-center gap-2">
                        <LayoutDashboard
                          className={
                            location.pathname === "/"
                              ? "text-purple-600"
                              : "text-gray-700"
                          }
                        />
                        Dashboard
                      </span>
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link to="/transactions">
                    <NavigationMenuLink
                      className={`px-4 py-2 rounded-md ${
                        location.pathname === "/transactions"
                          ? "bg-purple-100 text-purple-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="flex justify-between items-center gap-2">
                        <Receipt
                          className={
                            location.pathname === "/transactions"
                              ? "text-purple-600"
                              : "text-gray-700"
                          }
                        />
                        Transactions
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
