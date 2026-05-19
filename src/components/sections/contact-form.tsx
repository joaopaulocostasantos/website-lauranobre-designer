"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { leadSchema, type LeadFormData } from "@/lib/schema";
import { captureAndPersistUtms } from "@/lib/utm";
import { trackFormSubmit, trackGenerateLead } from "@/lib/ga4";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/lib/locale";

interface ContactFormProps {
  dict: Dictionary;
  locale: Locale;
}

function applyPhoneMask(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 7)
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactForm({ dict, locale }: ContactFormProps) {
  const router = useRouter();
  const { fields, errors: errMsgs } = dict.contact;
  const { submit, submitting } = fields;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: { lgpd: false },
  });

  const phoneValue = watch("phone") ?? "";
  const serviceValue = watch("service") ?? "";
  const lgpdValue = watch("lgpd");

  useEffect(() => {
    captureAndPersistUtms();
  }, []);

  async function onSubmit(data: LeadFormData) {
    const utms = captureAndPersistUtms();

    const payload = {
      name: data.name,
      phone: data.phone,
      email: data.email,
      service: data.service,
      message: data.message,
      source_utm: utms,
    };

    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      toast.error(errMsgs.generic);
      return;
    }

    trackFormSubmit("contact-form");
    trackGenerateLead({ service: data.service });

    router.push(`/${locale}/obrigado`);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6"
      aria-label="Formulário de contato"
    >
      {/* Name */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">{fields.name} *</Label>
        <Input
          id="name"
          placeholder={fields.namePlaceholder}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-sm text-destructive">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="phone">{fields.phone} *</Label>
        <Input
          id="phone"
          type="tel"
          placeholder={fields.phonePlaceholder}
          value={phoneValue}
          onChange={(e) =>
            setValue("phone", applyPhoneMask(e.target.value), {
              shouldValidate: true,
            })
          }
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone && (
          <p id="phone-error" role="alert" className="text-sm text-destructive">
            {errors.phone.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">{fields.email} *</Label>
        <Input
          id="email"
          type="email"
          placeholder={fields.emailPlaceholder}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="text-sm text-destructive">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Service */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="service">{fields.service} *</Label>
        <Select
          value={serviceValue}
          onValueChange={(val) =>
            setValue("service", val ?? "", { shouldValidate: true })
          }
        >
          <SelectTrigger
            id="service"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
          >
            <SelectValue placeholder={fields.servicePlaceholder} />
          </SelectTrigger>
          <SelectContent>
            {fields.serviceOptions.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.service && (
          <p id="service-error" role="alert" className="text-sm text-destructive">
            {errors.service.message}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">{fields.message}</Label>
        <Textarea
          id="message"
          placeholder={fields.messagePlaceholder}
          rows={4}
          className="resize-none"
          {...register("message")}
        />
      </div>

      {/* LGPD */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-3">
          <Checkbox
            id="lgpd"
            checked={lgpdValue === true}
            onCheckedChange={(checked) =>
              setValue("lgpd", checked === true, { shouldValidate: true })
            }
            aria-invalid={!!errors.lgpd}
            aria-describedby={errors.lgpd ? "lgpd-error" : undefined}
          />
          <Label htmlFor="lgpd" className="text-sm leading-relaxed cursor-pointer">
            {fields.lgpd.split("Política de Privacidade")[0]}
            <Link
              href={`/${locale}/privacidade`}
              className="underline hover:text-primary transition-colors"
              target="_blank"
            >
              Política de Privacidade
            </Link>
            {fields.lgpd.includes("Política de Privacidade")
              ? fields.lgpd.split("Política de Privacidade")[1]
              : ""}
          </Label>
        </div>
        {errors.lgpd && (
          <p id="lgpd-error" role="alert" className="text-sm text-destructive">
            {errors.lgpd.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2">
        {isSubmitting ? submitting : submit}
      </Button>
    </form>
  );
}
