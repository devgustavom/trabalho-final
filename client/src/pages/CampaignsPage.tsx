import { useState } from "react";
import { CampaignBanner } from "@/components/CampaignBanner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Target } from "lucide-react";

// todo: remove mock functionality
const mockCampaigns = [
  {
    id: "1",
    title: "Promocao de Verao",
    supplierName: "Distribuidora ABC",
    description: "Aproveite descontos especiais em toda linha de bebidas para o verao. Ofertas imperdíveis!",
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
  {
    id: "3",
    title: "Black Friday Antecipada",
    supplierName: "Alimentos Premium",
    description: "Ofertas exclusivas em toda linha de produtos importados",
    endDate: "25/11/2024",
    hasGoal: true,
    goalAmount: 100000,
    currentAmount: 100000,
    status: "ended" as const,
  },
  {
    id: "4",
    title: "Natal Premiado",
    supplierName: "Cosmeticos Brasil",
    description: "Monte seu kit de natal com precos especiais",
    endDate: "24/12/2024",
    hasGoal: true,
    goalAmount: 30000,
    currentAmount: 8500,
    status: "active" as const,
  },
];

interface NewCampaign {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  hasGoal: boolean;
  goalAmount: string;
  minOrderValue: string;
}

export function CampaignsPage({ isSupplier = false }: { isSupplier?: boolean }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  
  const [newCampaign, setNewCampaign] = useState<NewCampaign>({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    hasGoal: false,
    goalAmount: "",
    minOrderValue: "",
  });
  
  const filteredCampaigns = mockCampaigns.filter((campaign) => {
    const matchesSearch = 
      campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.supplierName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  
  const handleAddCampaign = () => {
    console.log("Add campaign:", newCampaign);
    setShowAddModal(false);
    setNewCampaign({
      title: "",
      description: "",
      startDate: "",
      endDate: "",
      hasGoal: false,
      goalAmount: "",
      minOrderValue: "",
    });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Campanhas</h1>
          <p className="text-muted-foreground">
            {isSupplier ? "Gerencie suas campanhas promocionais" : "Confira as campanhas ativas dos fornecedores"}
          </p>
        </div>
        {isSupplier && (
          <Button className="gap-2" onClick={() => setShowAddModal(true)} data-testid="button-add-campaign">
            <Plus className="h-4 w-4" />
            Nova Campanha
          </Button>
        )}
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar campanha..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-campaign"
          />
        </div>
        
        <Tabs value={statusFilter} onValueChange={setStatusFilter}>
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all">Todas</TabsTrigger>
            <TabsTrigger value="active" data-testid="tab-active">Ativas</TabsTrigger>
            <TabsTrigger value="ended" data-testid="tab-ended">Encerradas</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      {filteredCampaigns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCampaigns.map((campaign) => (
            <CampaignBanner
              key={campaign.id}
              {...campaign}
              onClick={() => console.log("Campaign clicked:", campaign.id)}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Nenhuma campanha encontrada</p>
          </CardContent>
        </Card>
      )}
      
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Nova Campanha</DialogTitle>
            <DialogDescription>
              Crie uma nova campanha promocional para seus produtos
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="campaignTitle">Titulo da Campanha</Label>
              <Input
                id="campaignTitle"
                value={newCampaign.title}
                onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
                placeholder="Ex: Promocao de Verao"
                data-testid="input-campaign-title"
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="campaignDescription">Descricao</Label>
              <Textarea
                id="campaignDescription"
                value={newCampaign.description}
                onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                placeholder="Descreva a campanha e suas vantagens"
                rows={3}
                data-testid="textarea-campaign-description"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="startDate">Data Inicio</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={newCampaign.startDate}
                  onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })}
                  data-testid="input-start-date"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="endDate">Data Fim</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={newCampaign.endDate}
                  onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })}
                  data-testid="input-end-date"
                />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="minOrderValue">Pedido Minimo (R$)</Label>
              <Input
                id="minOrderValue"
                type="number"
                step="0.01"
                value={newCampaign.minOrderValue}
                onChange={(e) => setNewCampaign({ ...newCampaign, minOrderValue: e.target.value })}
                placeholder="Opcional"
                data-testid="input-min-order"
              />
            </div>
            
            <div className="flex items-center justify-between p-4 border rounded-md">
              <div>
                <p className="font-medium">Campanha com Meta</p>
                <p className="text-sm text-muted-foreground">
                  Pedidos so sao validados se a meta for atingida
                </p>
              </div>
              <Switch
                checked={newCampaign.hasGoal}
                onCheckedChange={(checked) => setNewCampaign({ ...newCampaign, hasGoal: checked })}
                data-testid="switch-has-goal"
              />
            </div>
            
            {newCampaign.hasGoal && (
              <div className="grid gap-2">
                <Label htmlFor="goalAmount">Meta (R$)</Label>
                <Input
                  id="goalAmount"
                  type="number"
                  step="0.01"
                  value={newCampaign.goalAmount}
                  onChange={(e) => setNewCampaign({ ...newCampaign, goalAmount: e.target.value })}
                  placeholder="Valor total da meta"
                  data-testid="input-goal-amount"
                />
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAddCampaign} data-testid="button-save-campaign">
              Criar Campanha
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CampaignsPage;
