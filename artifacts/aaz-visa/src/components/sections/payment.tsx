import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, QrCode, CreditCard, Landmark } from "lucide-react";

export default function Payment() {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Payment Successful!",
        description: "Our team will contact you shortly.",
        className: "bg-green-600 text-white border-none"
      });
    }, 1500);
  };

  return (
    <section className="py-24 bg-slate-900/30">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Secure <span className="text-gradient-gold">Payments</span></h2>
          <p className="text-muted-foreground">Pay processing fees conveniently via multiple options.</p>
        </div>

        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle className="text-center text-xl font-normal text-white/80">Choose Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="upi" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-black/40 p-1 rounded-xl">
                <TabsTrigger value="upi" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><QrCode className="w-4 h-4 mr-2"/> UPI</TabsTrigger>
                <TabsTrigger value="card" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><CreditCard className="w-4 h-4 mr-2"/> Card</TabsTrigger>
                <TabsTrigger value="netbanking" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Landmark className="w-4 h-4 mr-2"/> Net Banking</TabsTrigger>
              </TabsList>
              
              <TabsContent value="upi" className="flex flex-col items-center justify-center p-6 bg-black/20 rounded-xl border border-white/5">
                <div className="w-48 h-48 bg-white p-2 rounded-lg flex items-center justify-center mb-4">
                  {/* Placeholder QR */}
                  <div className="w-full h-full border-4 border-dashed border-gray-300 rounded flex items-center justify-center relative">
                    <div className="absolute grid grid-cols-2 gap-1 w-2/3 h-2/3">
                       <div className="bg-gray-800 rounded-sm"></div>
                       <div className="bg-gray-800 rounded-sm"></div>
                       <div className="bg-gray-800 rounded-sm"></div>
                       <div className="bg-gray-800 rounded-sm"></div>
                    </div>
                  </div>
                </div>
                <p className="text-lg font-medium text-white mb-2">Scan to Pay via UPI</p>
                <p className="text-sm font-mono text-primary mb-6 bg-primary/10 px-4 py-2 rounded-lg border border-primary/20">info.aazvisa@gmail.com</p>
                <Button onClick={handlePay} disabled={isProcessing} className="w-full max-w-sm" size="lg">
                  {isProcessing ? <Loader2 className="animate-spin mr-2" /> : null}
                  I have paid
                </Button>
              </TabsContent>

              <TabsContent value="card">
                <form onSubmit={handlePay} className="space-y-4 bg-black/20 p-6 rounded-xl border border-white/5">
                  <div className="space-y-2">
                    <Label>Name on Card</Label>
                    <Input required placeholder="John Doe" className="bg-black/50 border-white/10" />
                  </div>
                  <div className="space-y-2">
                    <Label>Card Number</Label>
                    <Input required placeholder="0000 0000 0000 0000" className="bg-black/50 border-white/10" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Expiry</Label>
                      <Input required placeholder="MM/YY" className="bg-black/50 border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <Label>CVV</Label>
                      <Input required type="password" placeholder="123" className="bg-black/50 border-white/10" />
                    </div>
                  </div>
                  <Button type="submit" disabled={isProcessing} className="w-full mt-4" size="lg">
                    {isProcessing ? <Loader2 className="animate-spin mr-2" /> : null}
                    Pay Now
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="netbanking" className="bg-black/20 p-6 rounded-xl border border-white/5 text-center">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {['HDFC', 'SBI', 'ICICI', 'Axis'].map(bank => (
                    <Button key={bank} variant="outline" className="h-16 border-white/10 bg-black/40 hover:bg-primary hover:text-primary-foreground hover:border-primary">
                      {bank}
                    </Button>
                  ))}
                </div>
                <Button onClick={handlePay} disabled={isProcessing} className="w-full" size="lg">
                  {isProcessing ? <Loader2 className="animate-spin mr-2" /> : null}
                  Proceed to Bank
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
