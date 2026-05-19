import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  phone: z
    .string()
    .regex(/^\(\d{2}\) \d{5}-\d{4}$/, "WhatsApp inválido"),
  email: z.string().email("E-mail inválido"),
  service: z.string().min(1, "Selecione um serviço"),
  message: z.string().optional(),
  lgpd: z
    .boolean()
    .refine((v) => v === true, { message: "É necessário aceitar para continuar" }),
});

export type LeadFormData = z.infer<typeof leadSchema>;

export const leadApiSchema = leadSchema.omit({ lgpd: true }).extend({
  source_utm: z
    .object({
      utm_source: z.string().optional(),
      utm_medium: z.string().optional(),
      utm_campaign: z.string().optional(),
      utm_content: z.string().optional(),
      utm_term: z.string().optional(),
    })
    .optional(),
});

export type LeadApiPayload = z.infer<typeof leadApiSchema>;
