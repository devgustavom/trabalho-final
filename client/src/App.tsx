import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { DashboardLayout } from "@/components/DashboardLayout";
import { LoginPage } from "@/components/LoginPage";
import { useState } from "react";

import RetailerHome from "@/pages/RetailerHome";
import SupplierHome from "@/pages/SupplierHome";
import AdminHome from "@/pages/AdminHome";
import SupplierDetail from "@/pages/SupplierDetail";
import OrdersPage from "@/pages/OrdersPage";
import CashbackPage from "@/pages/CashbackPage";
import StoresPage from "@/pages/StoresPage";
import ProductsPage from "@/pages/ProductsPage";
import CampaignsPage from "@/pages/CampaignsPage";

type UserRole = "admin" | "supplier" | "retailer" | "telesales";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userRole, setUserRole] = useState<UserRole>("retailer");
  const [userName] = useState("Joao Silva");
  const [companyName] = useState("Mercado Central");

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <LoginPage onLogin={handleLogin} />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  const getHomePage = () => {
    switch (userRole) {
      case "admin":
        return <AdminHome />;
      case "supplier":
        return <SupplierHome />;
      case "retailer":
      case "telesales":
      default:
        return <RetailerHome />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <DashboardLayout
          userRole={userRole}
          userName={userName}
          companyName={companyName}
          onLogout={handleLogout}
        >
          <Switch>
            <Route path="/">{getHomePage()}</Route>
            <Route path="/admin" component={AdminHome} />
            <Route path="/supplier" component={SupplierHome} />
            <Route path="/supplier/:id" component={SupplierDetail} />
            <Route path="/orders" component={OrdersPage} />
            <Route path="/cashback" component={CashbackPage} />
            <Route path="/stores" component={StoresPage} />
            <Route path="/products" component={ProductsPage} />
            <Route path="/campaigns" component={CampaignsPage} />
            <Route component={NotFound} />
          </Switch>
        </DashboardLayout>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
