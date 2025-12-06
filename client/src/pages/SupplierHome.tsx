import { StatCard } from "@/components/StatCard";
import { OrderHistoryTable } from "@/components/OrderHistoryTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, DollarSign, Package, Target, Plus, ArrowRight } from "lucide-react";
import { Link } from "wouter";

// todo: remove mock functionality
const mockOrders = [
  {
    id: "1234",
    date: "05/12/2024",
    supplierName: "Minha Empresa",
    total: 1250.00,
    status: "pending" as const,
    isBudgetOnly: false,
    items: [
      { productName: "Produto A", quantity: 50, unitPrice: 15.00 },
      { productName: "Produto B", quantity: 25, unitPrice: 20.00 },
    ],
  },
  {
    id: "1235",
    date: "04/12/2024",
    supplierName: "Minha Empresa",
    total: 890.00,
    status: "separated" as const,
    isBudgetOnly: false,
    items: [
      { productName: "Produto C", quantity: 100, unitPrice: 8.90 },
    ],
  },
  {
    id: "1236",
    date: "03/12/2024",
    supplierName: "Minha Empresa",
    total: 2500.00,
    status: "shipped" as const,
    isBudgetOnly: true,
    items: [
      { productName: "Produto D", quantity: 40, unitPrice: 62.50 },
    ],
  },
];

const mockCampaigns = [
  { id: "1", name: "Promocao de Verao", status: "active", progress: 65, endDate: "15/01/2025" },
  { id: "2", name: "Black Friday", status: "ended", progress: 100, endDate: "30/11/2024" },
];

export function SupplierHome() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Dashboard do Fornecedor</h1>
          <p className="text-muted-foreground">Gerencie seus produtos, campanhas e pedidos</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="gap-2" data-testid="button-new-product">
            <Plus className="h-4 w-4" />
            Novo Produto
          </Button>
          <Button variant="outline" className="gap-2" data-testid="button-new-campaign">
            <Target className="h-4 w-4" />
            Nova Campanha
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pedidos Hoje"
          value={8}
          icon={ShoppingCart}
          trend={{ value: 25, isPositive: true }}
        />
        <StatCard
          title="Faturamento Mensal"
          value="R$ 45.230"
          icon={DollarSign}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Produtos Ativos"
          value={156}
          icon={Package}
          subtitle="12 com baixo estoque"
        />
        <StatCard
          title="Campanhas Ativas"
          value={2}
          icon={Target}
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
              <CardTitle className="text-lg">Pedidos Recentes</CardTitle>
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
                showSupplier={false}
                onViewOrder={(id) => console.log("View order:", id)}
              />
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Minhas Campanhas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockCampaigns.map((campaign) => (
                <div 
                  key={campaign.id} 
                  className="p-3 border rounded-md hover-elevate cursor-pointer"
                  data-testid={`card-campaign-${campaign.id}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-sm">{campaign.name}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      campaign.status === "active" 
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {campaign.status === "active" ? "Ativa" : "Encerrada"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Progresso: {campaign.progress}%</span>
                    <span>Ate {campaign.endDate}</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${campaign.progress}%` }}
                    />
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full gap-2" data-testid="button-manage-campaigns">
                Gerenciar Campanhas
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default SupplierHome;
