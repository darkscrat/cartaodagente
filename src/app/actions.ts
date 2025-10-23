'use server';

import { z } from 'zod';

// For this simplified example, we are not using the AI flow.
// import { enrichLeadData, type EnrichLeadDataInput, type EnrichLeadDataOutput } from '@/ai/flows/enrich-lead-data';

const LeadSchema = z.object({
  name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  email: z.string().email({ message: 'Por favor, insira um email válido.' }),
  whatsapp: z.string().min(10, { message: 'Por favor, insira um WhatsApp válido.' }),
  sexo: z.string({ required_error: 'Por favor, selecione o sexo.' }),
  idade: z.coerce.number().min(1, { message: 'Por favor, insira uma idade válida.' }),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: any; // Simplified, not using EnrichLeadDataOutput
};

export async function captureLead(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = LeadSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    const issues = validatedFields.error.issues.map((issue) => issue.message);
    return {
      message: 'Por favor, corrija os erros abaixo.',
      issues,
      fields: {
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        whatsapp: formData.get('whatsapp') as string,
        sexo: formData.get('sexo') as string,
        idade: formData.get('idade') as string,
      },
    };
  }

  try {
    // Here you would typically save the lead to a database.
    // For this example, we'll just simulate a success response
    // without calling the AI enrichment flow.
    console.log('Lead captured:', validatedFields.data);
    
    return {
      message: 'Lead capturado com sucesso!',
      data: validatedFields.data, // Returning the validated data
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Ocorreu um erro inesperado. Por favor, tente novamente.',
    };
  }
}
