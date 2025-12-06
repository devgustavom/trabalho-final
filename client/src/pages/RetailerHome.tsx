import { useState } from "react";
import { CampaignBanner } from "@/components/CampaignBanner";
import { SupplierCard } from "@/components/SupplierCard";
import { CashbackCard } from "@/components/CashbackCard";
import { StatCard } from "@/components/StatCard";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, ShoppingCart, Package, Wallet } from "lucide-react";

// todo: remove mock functionality
const mockCampaigns = [
  {
    id: "1",
    title: "Promocao de Verao",
    supplierName: "Distribuidora ABC",
    description: "Aproveite descontos especiais em toda linha de bebidas para o verao",
    endDate: "15/01/2025",
    hasGoal: true,
    goalAmount: 50000,
    currentAmount: 32500,
    status: "active" as const,
  },
  {
    id: "2",
    title: "Festival de Limpeza",
    supplierName: "Higiene Total Ltda",
    description: "Produtos de limpeza com ate 30% de desconto. Estoque limitado!",
    endDate: "20/12/2024",
    hasGoal: false,
    minOrderValue: 500,
    status: "active" as const,
  },
];

const mockSuppliers = [
  { id: "1", name: "Distribuidora ABC", category: "Bebidas", contactPhone: "11999999999", whatsappNumber: "5511999999999", activeCampaigns: 2, hasFiles: true },
  { id: "2", name: "Higiene Total Ltda", category: "Limpeza", contactPhone: "11988888888", whatsappNumber: "5511988888888", activeCampaigns: 1, hasFiles: false },
  { id: "3", name: "Alimentos Premium", category: "Alimentos", activeCampaigns: 0, hasFiles: true },
  { id: "4", name: "Cosmeticos Brasil", category: "Higiene Pessoal", whatsappNumber: "5511977777777", activeCampaigns: 1, hasFiles: true },
  { id: "5", name: "Papelaria Central", category: "Papelaria", activeCampaigns: 0, hasFiles: false },
  { id: "6", name: "Tech Supplies", category: "Eletronicos", whatsappNumber: "5511966666666", activeCampaigns: 3, hasFiles: true },
];

const categories = ["Todos", "Bebidas", "Limpeza", "Alimentos", "Higiene Pessoal", "Papelaria", "Eletronicos"];

export function RetailerHome() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  
  const filteredSuppliers = mockSuppliers.filter((supplier) => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || supplier.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Ola, bem-vindo!</h1>
        <p className="text-muted-foreground">Confira as campanhas em destaque e faca seus pedidos</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Pedidos este Mes"
          value={12}
          icon={ShoppingCart}
          subtitle="R$ 8.450 em compras"
        />
        <StatCard
          title="Produtos Disponiveis"
          value="2.340"
          icon={Package}
        />
        <div className="md:col-span-1">
          <CashbackCard
            availableBalance={245.80}
            pendingBalance={89.50}
            totalEarned={1234.50}
            onWithdraw={() => console.log("Withdraw")}
          />
        </div>
      </div>
      
      <section>
        <h2 className="text-xl font-semibold mb-4">Campanhas em Destaque</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCampaigns.map((campaign) => (
            <CampaignBanner
              key={campaign.id}
              {...campaign}
              onClick={() => console.log("Campaign clicked:", campaign.id)}
            />
          ))}
        </div>
      </section>
      
      <section>
        <h2 className="text-xl font-semibold mb-4">Fornecedores</h2>
        
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar fornecedor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-supplier"
            />
          </div>
          
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full md:w-auto">
            <TabsList className="flex-wrap h-auto">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="text-sm"
                  data-testid={`tab-category-${cat.toLowerCase()}`}
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSuppliers.map((supplier) => (
            <SupplierCard
              key={supplier.id}
              {...supplier}
              onClick={() => console.log("Supplier clicked:", supplier.id)}
            />
          ))}
        </div>
        
        {filteredSuppliers.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            Nenhum fornecedor encontrado
          </p>
        )}
      </section>
    </div>
  );
}

export default RetailerHome;
