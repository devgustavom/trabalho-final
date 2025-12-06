import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Plus, Edit, Trash2, MapPin, User, Phone, Copy, Check } from "lucide-react";

// todo: remove mock functionality
const mockStores = [
  { id: "1", name: "Mercado Central", manager: "Jose Silva", phone: "(11) 9999-1111", state: "SP", city: "Sao Paulo", orders: 45, active: true },
  { id: "2", name: "Supermercado Bom Preco", manager: "Maria Santos", phone: "(21) 9999-2222", state: "RJ", city: "Rio de Janeiro", orders: 38, active: true },
  { id: "3", name: "Mini Mercado do Ze", manager: "Ze da Silva", phone: "(31) 9999-3333", state: "MG", city: "Belo Horizonte", orders: 32, active: true },
  { id: "4", name: "Emporio Gourmet", manager: "Ana Costa", phone: "(41) 9999-4444", state: "PR", city: "Curitiba", orders: 28, active: false },
  { id: "5", name: "Mercadinho Familia", manager: "Pedro Lima", phone: "(51) 9999-5555", state: "RS", city: "Porto Alegre", orders: 22, active: true },
];

const brazilianStates = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];

export function StoresPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const [newStore, setNewStore] = useState({
    name: "",
    manager: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
  });
  
  const filteredStores = mockStores.filter((store) =>
    store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    store.manager.toLowerCase().includes(searchQuery.toLowerCase()) ||
    store.city.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleCopyCredentials = (storeId: string) => {
    const credentials = `Usuario: loja_${storeId}\nSenha: senha123`;
    navigator.clipboard.writeText(credentials);
    setCopiedId(storeId);
    setTimeout(() => setCopiedId(null), 2000);
  };
  
  const handleAddStore = () => {
    console.log("Add store:", newStore);
    setShowAddModal(false);
    setNewStore({ name: "", manager: "", phone: "", email: "", address: "", city: "", state: "" });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Lojas Cadastradas</h1>
          <p className="text-muted-foreground">Gerencie as lojas da plataforma</p>
        </div>
        <Button className="gap-2" onClick={() => setShowAddModal(true)} data-testid="button-add-store">
          <Plus className="h-4 w-4" />
          Nova Loja
        </Button>
      </div>
      
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar por nome, gerente ou cidade..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
          data-testid="input-search-store"
        />
      </div>
      
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Loja</TableHead>
                <TableHead>Gerente</TableHead>
                <TableHead>Localizacao</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Pedidos</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Acoes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStores.map((store) => (
                <TableRow key={store.id} data-testid={`row-store-${store.id}`}>
                  <TableCell className="font-medium">{store.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      {store.manager}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      {store.city}/{store.state}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      {store.phone}
                    </div>
                  </TableCell>
                  <TableCell>{store.orders}</TableCell>
                  <TableCell>
                    <Badge variant={store.active ? "default" : "secondary"}>
                      {store.active ? "Ativa" : "Inativa"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleCopyCredentials(store.id)}
                        title="Copiar credenciais"
                        data-testid={`button-copy-${store.id}`}
                      >
                        {copiedId === store.id ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        data-testid={`button-edit-${store.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        data-testid={`button-delete-${store.id}`}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Nova Loja</DialogTitle>
            <DialogDescription>
              Cadastre uma nova loja na plataforma. As credenciais serao geradas automaticamente.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="storeName">Nome da Loja</Label>
              <Input
                id="storeName"
                value={newStore.name}
                onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
                placeholder="Ex: Supermercado Central"
                data-testid="input-store-name"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="manager">Gerente</Label>
                <Input
                  id="manager"
                  value={newStore.manager}
                  onChange={(e) => setNewStore({ ...newStore, manager: e.target.value })}
                  placeholder="Nome do gerente"
                  data-testid="input-manager"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  value={newStore.phone}
                  onChange={(e) => setNewStore({ ...newStore, phone: e.target.value })}
                  placeholder="(00) 00000-0000"
                  data-testid="input-phone"
                />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={newStore.email}
                onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
                placeholder="email@loja.com"
                data-testid="input-email"
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="address">Endereco</Label>
              <Input
                id="address"
                value={newStore.address}
                onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
                placeholder="Rua, numero, bairro"
                data-testid="input-address"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="city">Cidade</Label>
                <Input
                  id="city"
                  value={newStore.city}
                  onChange={(e) => setNewStore({ ...newStore, city: e.target.value })}
                  placeholder="Cidade"
                  data-testid="input-city"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="state">Estado</Label>
                <Select
                  value={newStore.state}
                  onValueChange={(value) => setNewStore({ ...newStore, state: value })}
                >
                  <SelectTrigger data-testid="select-state">
                    <SelectValue placeholder="UF" />
                  </SelectTrigger>
                  <SelectContent>
                    {brazilianStates.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAddStore} data-testid="button-save-store">
              Cadastrar Loja
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default StoresPage;
