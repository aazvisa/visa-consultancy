import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useSubmitApplication } from "@workspace/api-client-react";
import { Loader2, Download, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  mobile: z.string().min(10, "Valid mobile number required"),
  countryCode: z.string(),
  email: z.string().email("Invalid email address"),
  visaType: z.string().min(1, "Please select a visa type"),
  destination: z.string().min(2, "Please enter destination country"),
});

// Helper to convert file to base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

export default function ApplicationForm() {
  const { toast } = useToast();
  const submitMutation = useSubmitApplication();
  
  const [photo, setPhoto] = useState<File | null>(null);
  const [passportFront, setPassportFront] = useState<File | null>(null);
  const [passportBack, setPassportBack] = useState<File | null>(null);
  
  const [successData, setSuccessData] = useState<any>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      countryCode: "+91",
      email: "",
      visaType: "",
      destination: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      let passportPhotoUrl = null;
      let passportFrontUrl = null;
      let passportBackUrl = null;

      if (photo) passportPhotoUrl = await fileToBase64(photo);
      if (passportFront) passportFrontUrl = await fileToBase64(passportFront);
      if (passportBack) passportBackUrl = await fileToBase64(passportBack);

      submitMutation.mutate({
        data: {
          ...values,
          passportPhotoUrl,
          passportFrontUrl,
          passportBackUrl
        }
      }, {
        onSuccess: (data) => {
          setSuccessData(data);
          form.reset();
          setPhoto(null);
          setPassportFront(null);
          setPassportBack(null);
        },
        onError: () => {
          toast({
            title: "Submission Failed",
            description: "Please try again later.",
            variant: "destructive"
          });
        }
      });
    } catch (err) {
      console.error(err);
      toast({ title: "Error processing files", variant: "destructive" });
    }
  }

  const handleDownloadReceipt = () => {
    if (!successData) return;
    
    const receiptHtml = `
      <html>
        <head>
          <title>Application Receipt - ${successData.applicationNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; color: #333; line-height: 1.6; }
            .header { text-align: center; border-bottom: 2px solid #D4AF37; padding-bottom: 20px; margin-bottom: 20px; }
            .header h1 { color: #0A1628; margin: 0; }
            .header p { color: #666; margin: 5px 0; }
            .row { display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 10px; }
            .label { font-weight: bold; color: #555; }
            .footer { margin-top: 40px; text-align: center; font-size: 0.9em; color: #777; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>AAZ VISA EXPORT</h1>
            <p>Your Gateway to 190+ Countries</p>
            <p>Tikamgarh, Madhya Pradesh | +91 8818852109 | info.aazvisa@gmail.com</p>
          </div>
          <h2>Application Receipt</h2>
          <div class="row"><span class="label">Application Number:</span> <span>${successData.applicationNumber}</span></div>
          <div class="row"><span class="label">Date:</span> <span>${new Date(successData.createdAt).toLocaleDateString()}</span></div>
          <div class="row"><span class="label">Applicant Name:</span> <span>${successData.fullName}</span></div>
          <div class="row"><span class="label">Mobile:</span> <span>${successData.countryCode} ${successData.mobile}</span></div>
          <div class="row"><span class="label">Email:</span> <span>${successData.email}</span></div>
          <div class="row"><span class="label">Visa Type:</span> <span>${successData.visaType}</span></div>
          <div class="row"><span class="label">Destination:</span> <span>${successData.destination}</span></div>
          <div class="row"><span class="label">Status:</span> <span>Pending Review</span></div>
          
          <div class="footer">
            <p>Thank you for choosing AAZ VISA EXPORT.</p>
            <p>Our team will contact you shortly at +91 8818852109 to proceed with your application.</p>
          </div>
        </body>
      </html>
    `;
    
    const blob = new Blob([receiptHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AAZ_Receipt_${successData.applicationNumber}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="apply" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Start Your <span className="text-gradient-gold">Application</span></h2>
          <p className="text-muted-foreground text-lg">Fill out the form below and our experts will get in touch with you.</p>
        </div>

        <Card className="glass border-white/10 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Application Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name (As per Passport)</FormLabel>
                        <FormControl><Input placeholder="John Doe" {...field} className="bg-background/50 border-white/10" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-3 gap-2">
                    <FormField
                      control={form.control}
                      name="countryCode"
                      render={({ field }) => (
                        <FormItem className="col-span-1">
                          <FormLabel>Code</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-background/50 border-white/10">
                                <SelectValue placeholder="Code" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="+91">🇮🇳 +91</SelectItem>
                              <SelectItem value="+1">🇺🇸 +1</SelectItem>
                              <SelectItem value="+44">🇬🇧 +44</SelectItem>
                              <SelectItem value="+971">🇦🇪 +971</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="mobile"
                      render={({ field }) => (
                        <FormItem className="col-span-2">
                          <FormLabel>Mobile Number</FormLabel>
                          <FormControl><Input placeholder="8818852109" {...field} className="bg-background/50 border-white/10" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl><Input type="email" placeholder="john@example.com" {...field} className="bg-background/50 border-white/10" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="destination"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Destination Country</FormLabel>
                        <FormControl><Input placeholder="e.g., Canada, Dubai, UK" {...field} className="bg-background/50 border-white/10" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="visaType"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Service Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background/50 border-white/10">
                              <SelectValue placeholder="Select Visa/Service Type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Tourist Visa">Tourist Visa</SelectItem>
                            <SelectItem value="Visit Visa">Visit Visa</SelectItem>
                            <SelectItem value="Work Permit">Work Permit</SelectItem>
                            <SelectItem value="Holiday Package">Holiday Package</SelectItem>
                            <SelectItem value="Ticket Booking">Ticket Booking</SelectItem>
                            <SelectItem value="VFS Appointment">VFS Appointment Booking</SelectItem>
                            <SelectItem value="Business Visa">Business Visa</SelectItem>
                            <SelectItem value="Travel Insurance">Travel Insurance</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h3 className="text-lg font-medium mb-4">Document Uploads (Optional)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium leading-none">Passport Photo</label>
                      <Input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} className="bg-background/50 border-white/10 file:text-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium leading-none">Passport Front Page</label>
                      <Input type="file" accept="image/*,.pdf" onChange={(e) => setPassportFront(e.target.files?.[0] || null)} className="bg-background/50 border-white/10 file:text-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium leading-none">Passport Last Page</label>
                      <Input type="file" accept="image/*,.pdf" onChange={(e) => setPassportBack(e.target.files?.[0] || null)} className="bg-background/50 border-white/10 file:text-white" />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-primary text-primary-foreground h-12 text-lg hover:bg-primary/90 mt-8" disabled={submitMutation.isPending}>
                  {submitMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : null}
                  Submit Application
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Dialog open={!!successData} onOpenChange={() => setSuccessData(null)}>
          <DialogContent className="sm:max-w-md bg-slate-900 border-white/10 text-white">
            <DialogHeader>
              <div className="mx-auto w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <DialogTitle className="text-center text-2xl font-bold text-gradient-gold">Application Submitted!</DialogTitle>
              <DialogDescription className="text-center text-white/80 text-lg pt-2">
                Thank you {successData?.fullName}! Your application has been received.
              </DialogDescription>
            </DialogHeader>
            <div className="bg-black/30 p-4 rounded-lg my-4 text-center border border-white/5">
              <p className="text-sm text-white/60 mb-1">Application Number</p>
              <p className="font-mono text-xl font-bold tracking-widest text-primary">{successData?.applicationNumber}</p>
            </div>
            <div className="text-center text-sm text-white/60 mb-6">
              Our team will contact you shortly at +91 8818852109 to proceed with your application.
            </div>
            <Button onClick={handleDownloadReceipt} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <Download className="mr-2 h-4 w-4" /> Download Receipt
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
