import { useState } from "react";
import { OrderHistoryTable } from "@/components/OrderHistoryTable";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter } from "lucide-react";

// todo: remove mock functionality
const mockOrders = [
  {
    id: "1234",
    date: "05/12/2024",
    supplierName: "Distribuidora ABC",
    total: 1250.00,
    status: "delivered" as const,
    isBudgetOnly: false,
    items: [
      { productName: "Refrigerante Cola 2L", quantity: 50, unitPrice: 7.99 },
      { productName: "Agua Mineral Pack c/12", quantity: 20, unitPrice: 18.50 },
      { productName: "Suco Natural 1L", quantity: 30, unitPrice: 12.00 },
    ],
  },
  {
    id: "1235",
    date: "04/12/2024",
    supplierName: "Higiene Total Ltda",
    total: 890.00,
    status: "shipped" as const,
    isBudgetOnly: false,
    notes: "Entregar pela manha",
    items: [
      { productName: "Detergente 500ml", quantity: 100, unitPrice: 2.99 },
      { productName: "Desinfetante 2L", quantity: 50, unitPrice: 8.90 },
    ],
  },
  {
    id: "1236",
    date: "03/12/2024",
    supplierName: "Alimentos Premium",
    total: 2500.00,
    status: "pending" as const,
    isBudgetOnly: true,
    items: [
      { productName: "Azeite Extra Virgem 500ml", quantity: 40, unitPrice: 32.50 },
      { productName: "Massa Gourmet 500g", quantity: 60, unitPrice: 18.00 },
    ],
  },
  {
    id: "1237",
    date: "02/12/2024",
    supplierName: "Distribuidora ABC",
    total: 3200.00,
    status: "separated" as const,
    isBudgetOnly: false,
    items: [
      { productName: "Cerveja Premium Pack", quantity: 80, unitPrice: 40.00 },
    ],
  },
  {
    id: "1238",
    date: "01/12/2024",
    supplierName: "Cosmeticos Brasil",
    total: 750.00,
    status: "cancelled" as const,
    isBudgetOnly: false,
    notes: "Cancelado pelo cliente",
    items: [
      { productName: "Shampoo 400ml", quantity: 50, unitPrice: 15.00 },
    ],
  },
];

export function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  
  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch = 
      order.id.includes(searchQuery) || 
      order.supplierName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Meus Pedidos</h1>
        <p className="text-muted-foreground">Acompanhe o status dos seus pedidos</p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por numero ou fornecedor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-order"
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-48" data-testid="select-status-filter">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="pending">Pendente</SelectItem>
            <SelectItem value="confirmed">Confirmado</SelectItem>
            <SelectItem value="separated">Separado</SelectItem>
            <SelectItem value="shipped">Enviado</SelectItem>
            <SelectItem value="delivered">Entregue</SelectItem>
            <SelectItem value="cancelled">Cancelado</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <OrderHistoryTable
        orders={filteredOrders}
        onViewOrder={(id) => console.log("View order:", id)}
        onRepeatOrder={(id) => console.log("Repeat order:", id)}
      />
    </div>
  );
}

export default OrdersPage;
