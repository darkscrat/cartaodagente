'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect, useRef, useState } from 'react';

import { captureLead } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      GARANTIR MEU ACESSO
    </Button>
  );
}

export default function LeadForm() {
  const initialState = { message: '', issues: [], data: undefined };
  const [state, formAction] = useActionState(captureLead, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  useEffect(() => {
    if (state.message && (state.data || state.issues?.length === 0)) {
        if(state.data){
            setIsDialogOpen(true);
        }
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="flex flex-col items-center justify-center">
      <Card className="w-full max-w-md mx-auto bg-card/80 backdrop-blur-sm border-border/60 shadow-lg rounded-2xl">
        <CardHeader className="text-center lg:text-left p-6 pb-4">
          <CardTitle className="font-headline text-2xl">Preencha os seus dados</CardTitle>
          <CardDescription>Preencha os seus dados e tenha o acesso antes das outras pessoas a esse “Segredo”.</CardDescription>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <form ref={formRef} action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="sr-only">Nome*</Label>
              <Input id="name" name="name" placeholder="Nome*" required className="bg-white text-black placeholder:text-gray-500" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="sr-only">Email*</Label>
              <Input id="email" name="email" type="email" placeholder="Email*" required className="bg-white text-black placeholder:text-gray-500" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp" className="sr-only">WhatsApp*</Label>
              <Input id="whatsapp" name="whatsapp" placeholder="WhatsApp*" required className="bg-white text-black placeholder:text-gray-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="idade" className="sr-only">Idade</Label>
                <Input id="idade" name="idade" type="number" placeholder="Idade" required className="bg-white text-black placeholder:text-gray-500" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sexo" className="sr-only">Sexo</Label>
                <Select name="sexo">
                  <SelectTrigger className="bg-white text-black placeholder:text-gray-500">
                    <SelectValue placeholder="Sexo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="masculino">Masculino</SelectItem>
                    <SelectItem value="feminino">Feminino</SelectItem>
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <SubmitButton />
            
            {state.issues && state.issues.length > 0 && (
              <div className="flex items-start space-x-2 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <div>
                  <p className="font-semibold">{state.message}</p>
                  <ul className="list-disc pl-5">
                    {state.issues.map((issue, index) => (
                      <li key={index}>{issue}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
             {state.message && !state.data && !state.issues && (
              <div className="flex items-start space-x-2 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <p className="font-semibold">{state.message}</p>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
      
      <p className="text-xs text-center text-muted-foreground mt-4">
        Enviando seus dados você concorda com nossos{" "}
         <Dialog open={isTermsOpen} onOpenChange={setIsTermsOpen}>
          <DialogTrigger asChild>
            <button type="button" className="underline">Termos de uso</button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Termos de uso</DialogTitle>
            </DialogHeader>
            <div>
              teste
            </div>
          </DialogContent>
        </Dialog>.
      </p>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
              <CheckCircle2 className="h-6 w-6 text-green-500" />
              Sucesso!
            </DialogTitle>
            <DialogDescription>
             Seus dados foram enviados. Em breve um de nossos consultores entrará em contato.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
