import { useState } from "react";
import { CashbackCard } from "@/components/CashbackCard";
import { WithdrawModal } from "@/components/WithdrawModal";
import { FileUploader } from "@/components/FileUploader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Clock, CheckCircle2, XCircle, AlertCircle } from "lucide-react";

// todo: remove mock functionality
const mockHistory = [
  { id: "1", date: "05/12/2024", order: "#1234", supplier: "Distribuidora ABC", amount: 62.50, status: "confirmed" },
  { id: "2", date: "04/12/2024", order: "#1235", supplier: "Higiene Total Ltda", amount: 26.70, status: "pending" },
  { id: "3", date: "03/12/2024", order: "#1236", supplier: "Alimentos Premium", amount: 125.00, status: "pending" },
  { id: "4", date: "01/12/2024", order: "#1230", supplier: "Distribuidora ABC", amount: 45.00, status: "confirmed" },
  { id: "5", date: "28/11/2024", order: "#1225", supplier: "Tech Supplies", amount: 89.50, status: "confirmed" },
];

const mockWithdrawals = [
  { id: "1", date: "30/11/2024", amount: 200.00, pixKey: "***.456.789-**", status: "completed" },
  { id: "2", date: "15/11/2024", amount: 150.00, pixKey: "***.456.789-**", status: "completed" },
];

const mockInvoices = [
  { id: "1", name: "DANFE_1234.pdf", type: "pdf" as const, size: "1.2 MB", uploadedAt: "05/12/2024" },
  { id: "2", name: "Orcamento_1236.jpg", type: "image" as const, size: "450 KB", uploadedAt: "03/12/2024" },
];

const statusConfig: Record<string, { icon: typeof Clock; color: string; label: string }> = {
  pending: { icon: Clock, color: "text-amber-600 dark:text-amber-400", label: "Pendente" },
  confirmed: { icon: CheckCircle2, color: "text-green-600 dark:text-green-400", label: "Confirmado" },
  completed: { icon: CheckCircle2, color: "text-green-600 dark:text-green-400", label: "Concluido" },
  rejected: { icon: XCircle, color: "text-red-600 dark:text-red-400", label: "Rejeitado" },
};

export function CashbackPage() {
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Meu Cashback</h1>
        <p className="text-muted-foreground">Acompanhe seu saldo e solicite saques</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CashbackCard
          availableBalance={245.80}
          pendingBalance={151.70}
          totalEarned={1234.50}
          onWithdraw={() => setShowWithdrawModal(true)}
        />
        
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Enviar Comprovantes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Envie a DANFE ou foto do orcamento para confirmar seu cashback
            </p>
            <FileUploader
              files={mockInvoices}
              onUpload={(files) => console.log("Upload files:", files)}
              onDelete={(id) => console.log("Delete file:", id)}
              onDownload={(id) => console.log("Download file:", id)}
              accept=".pdf,.png,.jpg,.jpeg"
            />
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="history" className="space-y-6">
        <TabsList>
          <TabsTrigger value="history" data-testid="tab-history">Historico de Cashback</TabsTrigger>
          <TabsTrigger value="withdrawals" data-testid="tab-withdrawals">Saques</TabsTrigger>
        </TabsList>
        
        <TabsContent value="history">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Pedido</TableHead>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockHistory.map((item) => {
                    const config = statusConfig[item.status];
                    const StatusIcon = config.icon;
                    return (
                      <TableRow key={item.id} data-testid={`row-cashback-${item.id}`}>
                        <TableCell>{item.date}</TableCell>
                        <TableCell className="font-medium">{item.order}</TableCell>
                        <TableCell>{item.supplier}</TableCell>
                        <TableCell className="font-medium text-green-600 dark:text-green-400">
                          + R$ {item.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell>
                          <div className={`flex items-center gap-1.5 ${config.color}`}>
                            <StatusIcon className="h-4 w-4" />
                            <span className="text-sm">{config.label}</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="withdrawals">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Chave PIX</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockWithdrawals.map((item) => {
                    const config = statusConfig[item.status];
                    const StatusIcon = config.icon;
                    return (
                      <TableRow key={item.id} data-testid={`row-withdrawal-${item.id}`}>
                        <TableCell>{item.date}</TableCell>
                        <TableCell className="font-medium">
                          R$ {item.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{item.pixKey}</TableCell>
                        <TableCell>
                          <div className={`flex items-center gap-1.5 ${config.color}`}>
                            <StatusIcon className="h-4 w-4" />
                            <span className="text-sm">{config.label}</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <WithdrawModal
        open={showWithdrawModal}
        onOpenChange={setShowWithdrawModal}
        availableBalance={245.80}
        onConfirm={(data) => {
          console.log("Withdraw confirmed:", data);
          setShowWithdrawModal(false);
        }}
      />
    </div>
  );
}

export default CashbackPage;
