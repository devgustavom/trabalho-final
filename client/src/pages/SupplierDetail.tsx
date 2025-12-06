import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CampaignBanner } from "@/components/CampaignBanner";
import { ProductCard } from "@/components/ProductCard";
import { OrderTotalizer } from "@/components/OrderTotalizer";
import { OrderConfirmModal } from "@/components/OrderConfirmModal";
import { FileUploader } from "@/components/FileUploader";
import { 
  ArrowLeft, 
  Building2, 
  Phone, 
  Mail, 
  MessageCircle, 
  FileText,
  MapPin,
  ShoppingCart
} from "lucide-react";

// todo: remove mock functionality
const mockSupplier = {
  id: "1",
  name: "Distribuidora ABC",
  category: "Bebidas",
  description: "Maior distribuidora de bebidas da regiao, com mais de 20 anos de experiencia no mercado.",
  contactPhone: "(11) 9999-9999",
  contactEmail: "contato@distribuidorabc.com.br",
  whatsappNumber: "5511999999999",
  address: "Rua das Industrias, 1000 - Sao Paulo/SP",
  commercialPolicy: "Pagamento em 30/60/90 dias para compras acima de R$ 500. Frete gratis para pedidos acima de R$ 1.000. Cashback de 5% para lojas do estado de SP.",
};

const mockCampaigns = [
  {
    id: "1",
    title: "Promocao de Verao",
    supplierName: "Distribuidora ABC",
    description: "Aproveite descontos especiais em toda linha de bebidas",
    endDate: "15/01/2025",
    hasGoal: true,
    goalAmount: 50000,
    currentAmount: 32500,
    status: "active" as const,
  },
];

const mockProducts = [
  { id: "1", name: "Refrigerante Cola 2L", price: 7.99, originalPrice: 9.99, stock: 150, unit: "unidades" },
  { id: "2", name: "Agua Mineral 500ml Pack c/12", price: 18.50, stock: 80, unit: "packs" },
  { id: "3", name: "Suco Natural Laranja 1L", price: 12.00, stock: 45, unit: "unidades" },
  { id: "4", name: "Cerveja Lager 350ml Pack c/12", price: 35.90, originalPrice: 42.00, stock: 200, unit: "packs" },
  { id: "5", name: "Energetico 250ml", price: 8.50, stock: 120, unit: "unidades" },
  { id: "6", name: "Agua Tonica 350ml", price: 4.50, stock: 0, unit: "unidades" },
];

const mockFiles = [
  { id: "1", name: "Politica_Comercial_2024.pdf", type: "pdf" as const, size: "2.4 MB", uploadedAt: "01/12/2024" },
  { id: "2", name: "Tabela_Precos.xlsx", type: "spreadsheet" as const, size: "156 KB", uploadedAt: "28/11/2024" },
];

interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
}

export function SupplierDetail() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  
  const handleQuantityChange = (productId: string, quantity: number, price: number, name: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (quantity === 0) {
        return prev.filter((item) => item.productId !== productId);
      }
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        );
      }
      return [...prev, { productId, quantity, price, name }];
    });
  };
  
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cashbackPercent = 5;
  
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${mockSupplier.whatsappNumber}`, "_blank");
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button variant="ghost" size="icon" data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-semibold">{mockSupplier.name}</h1>
          <p className="text-muted-foreground">{mockSupplier.category}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-muted-foreground">{mockSupplier.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-md">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Telefone</p>
                    <p className="font-medium">{mockSupplier.contactPhone}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-md">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">E-mail</p>
                    <p className="font-medium">{mockSupplier.contactEmail}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 md:col-span-2">
                  <div className="p-2 bg-muted rounded-md">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Endereco</p>
                    <p className="font-medium">{mockSupplier.address}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 pt-2">
                <Button className="gap-2" onClick={handleWhatsApp} data-testid="button-whatsapp">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
                <Button variant="outline" className="gap-2" data-testid="button-call">
                  <Phone className="h-4 w-4" />
                  Ligar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Politica Comercial
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{mockSupplier.commercialPolicy}</p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="products" className="space-y-6">
        <TabsList>
          <TabsTrigger value="products" className="gap-2" data-testid="tab-products">
            <ShoppingCart className="h-4 w-4" />
            Fazer Pedido
          </TabsTrigger>
          <TabsTrigger value="campaigns" data-testid="tab-campaigns">
            Campanhas
          </TabsTrigger>
          <TabsTrigger value="files" data-testid="tab-files">
            Arquivos
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="products" className="space-y-6">
          {cart.length > 0 && (
            <OrderTotalizer
              subtotal={subtotal}
              cashbackPercent={cashbackPercent}
              itemCount={itemCount}
              minOrderValue={500}
              onCheckout={() => setShowConfirmModal(true)}
            />
          )}
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {mockProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onQuantityChange={(qty) => handleQuantityChange(product.id, qty, product.price, product.name)}
                initialQuantity={cart.find((item) => item.productId === product.id)?.quantity || 0}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="campaigns">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCampaigns.map((campaign) => (
              <CampaignBanner key={campaign.id} {...campaign} />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="files">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Arquivos Disponiveis</CardTitle>
            </CardHeader>
            <CardContent>
              <FileUploader
                files={mockFiles}
                isEditable={false}
                onDownload={(id) => console.log("Download file:", id)}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <OrderConfirmModal
        open={showConfirmModal}
        onOpenChange={setShowConfirmModal}
        total={subtotal}
        cashbackAmount={(subtotal * cashbackPercent) / 100}
        supplierName={mockSupplier.name}
        onConfirm={(data) => {
          console.log("Order confirmed:", data);
          setShowConfirmModal(false);
          setCart([]);
        }}
      />
    </div>
  );
}

export default SupplierDetail;
