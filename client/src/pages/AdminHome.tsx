import { StatCard } from "@/components/StatCard";
import { OrderHistoryTable } from "@/components/OrderHistoryTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, DollarSign, Users, Building2, Plus, ArrowRight, TrendingUp } from "lucide-react";
import { Link } from "wouter";

// todo: remove mock functionality
const mockOrders = [
  {
    id: "1234",
    date: "05/12/2024",
    supplierName: "Distribuidora ABC",
    total: 1250.00,
    status: "pending" as const,
    isBudgetOnly: false,
    items: [
      { productName: "Refrigerante Cola 2L", quantity: 50, unitPrice: 7.99 },
      { productName: "Agua Mineral Pack c/12", quantity: 20, unitPrice: 18.50 },
    ],
  },
  {
    id: "1235",
    date: "04/12/2024",
    supplierName: "Higiene Total Ltda",
    total: 890.00,
    status: "shipped" as const,
    isBudgetOnly: false,
    items: [
      { productName: "Detergente 500ml", quantity: 100, unitPrice: 2.99 },
      { productName: "Desinfetante 2L", quantity: 50, unitPrice: 8.90 },
    ],
  },
];

const mockTopSuppliers = [
  { name: "Distribuidora ABC", orders: 145, revenue: 125000 },
  { name: "Higiene Total Ltda", orders: 98, revenue: 87500 },
  { name: "Alimentos Premium", orders: 76, revenue: 65200 },
];

const mockTopStores = [
  { name: "Mercado Central", orders: 45, total: 32500 },
  { name: "Supermercado Bom Preco", orders: 38, total: 28900 },
  { name: "Mini Mercado do Ze", orders: 32, total: 21400 },
];

export function AdminHome() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Painel Administrativo</h1>
          <p className="text-muted-foreground">Visao geral da plataforma Central de Compras</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="gap-2" data-testid="button-new-store">
            <Plus className="h-4 w-4" />
            Nova Loja
          </Button>
          <Button variant="outline" className="gap-2" data-testid="button-new-supplier">
            <Building2 className="h-4 w-4" />
            Novo Fornecedor
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pedidos Hoje"
          value={42}
          icon={ShoppingCart}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Faturamento Mensal"
          value="R$ 458.230"
          icon={DollarSign}
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Lojas Ativas"
          value={128}
          icon={Users}
          subtitle="De 150 cadastradas"
        />
        <StatCard
          title="Fornecedores"
          value={24}
          icon={Building2}
          subtitle="6 com campanhas ativas"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
              <CardTitle className="text-lg">Ultimos Pedidos</CardTitle>
              <Link href="/orders">
                <Button variant="ghost" size="sm" className="gap-1">
                  Ver todos
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              <OrderHistoryTable
                orders={mockOrders}
                onViewOrder={(id) => console.log("View order:", id)}
              />
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Top Fornecedores
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockTopSuppliers.map((supplier, idx) => (
                <div 
                  key={supplier.name} 
                  className="flex items-center justify-between p-2 rounded-md hover-elevate cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center font-medium">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-medium text-sm">{supplier.name}</p>
                      <p className="text-xs text-muted-foreground">{supplier.orders} pedidos</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium">
                    R$ {(supplier.revenue / 1000).toFixed(0)}k
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Lojas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockTopStores.map((store, idx) => (
                <div 
                  key={store.name} 
                  className="flex items-center justify-between p-2 rounded-md hover-elevate cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm flex items-center justify-center font-medium">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-medium text-sm">{store.name}</p>
                      <p className="text-xs text-muted-foreground">{store.orders} pedidos</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium">
                    R$ {(store.total / 1000).toFixed(1)}k
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default AdminHome;
