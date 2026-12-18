"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { freeAudit } from "@/lib/offers";
import { captureLeadSource, type LeadSource } from "@/lib/lead-source";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caract\u00e8res.").max(120),
  email: z.string().email("Adresse e-mail invalide.").max(200),
  phone: z
    .string()
    .regex(/^(\+33|0)[1-9](\d{2}){4}$/, "Num\u00e9ro de t\u00e9l\u00e9phone invalide.")
    .or(z.literal(""))
    .optional(),
  projectType: z.string().min(1, "Veuillez s\u00e9lectionner un type de projet."),
  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caract\u00e8res.")
    .max(5000, "Le message ne peut d\u00e9passer 5\u00a0000 caract\u00e8res."),
  // Honeypot anti-spam \u2014 restera vide pour les humains.
  website: z.string().max(0).optional().or(z.literal("")),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

// Source unique des choix « Type de projet » : alimente les items du menu
// ET la traduction valeur technique → libellé affiché dans le champ.
const projectOptions = [
  { value: "audit", label: "Audit gratuit de mon site ou de ma fiche Google" },
  { value: "vitrine", label: "Pack Vitrine — 790 € net" },
  { value: "sur-mesure", label: "Offre sur-mesure — sur devis" },
  { value: "maintenance", label: "Maintenance seule" },
  { value: "autre", label: "Autre / je ne sais pas encore" },
] as const;

const PROJECT_PLACEHOLDER = "Choisir une formule";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [sentType, setSentType] = useState<string>("");
  const source = useRef<LeadSource | undefined>(undefined);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
      website: "",
    },
  });

  const projectType = watch("projectType");
  const isAudit = projectType === "audit";

  // Lu dans le navigateur (et non via useSearchParams) pour que /contact reste
  // pré-rendue : ?sujet=audit pré-sélectionne la formule, et on note d'où vient
  // le visiteur (page, utm, domaine précédent).
  useEffect(() => {
    source.current = captureLeadSource();
    const sujet = new URLSearchParams(window.location.search).get("sujet");
    if (sujet && projectOptions.some((o) => o.value === sujet)) {
      setValue("projectType", sujet);
    }
  }, [setValue]);

  async function onSubmit(data: ContactFormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: source.current }),
      });
      if (!res.ok) throw new Error("Erreur serveur");
      setSentType(data.projectType);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#E4E4E7] bg-white p-12 text-center">
        <CheckCircle2 className="size-12 text-[#FF6B2C]" />
        <h2 className="font-heading text-xl font-semibold text-[#0A0A0A]">
          Message envoy&eacute; !
        </h2>
        <p className="text-[#71717A]">
          {sentType === "audit"
            ? `Votre audit vous arrive par e-mail sous ${freeAudit.delay}.`
            : "Nous vous répondons par e-mail sous 24 h ouvrées."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative space-y-6 rounded-2xl border border-[#E4E4E7] bg-white p-8"
    >
      {/* Honeypot — masqué visuellement et au focus clavier, rempli par les bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 size-0 overflow-hidden">
        <label htmlFor="website">Site web (ne pas remplir)</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          Une erreur est survenue. Veuillez r&eacute;essayer.
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nom complet *</Label>
          <Input
            id="name"
            placeholder="Camille Lefebvre"
            autoComplete="name"
            {...register("name")}
            className={errors.name ? "border-red-400" : ""}
          />
          {errors.name && (
            <p className="text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">E-mail *</Label>
          <Input
            id="email"
            type="email"
            placeholder="camille@studio-orfevre.fr"
            autoComplete="email"
            {...register("email")}
            className={errors.email ? "border-red-400" : ""}
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">T&eacute;l&eacute;phone</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="06 12 34 56 78"
            autoComplete="tel"
            {...register("phone")}
            className={errors.phone ? "border-red-400" : ""}
          />
          {errors.phone && (
            <p className="text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectType">Type de projet *</Label>
          <Select
            value={projectType || null}
            onValueChange={(v: string | null) => {
              if (v) setValue("projectType", v, { shouldValidate: true });
            }}
          >
            <SelectTrigger
              id="projectType"
              aria-label="Type de projet"
              aria-invalid={errors.projectType ? true : undefined}
              className={`w-full ${errors.projectType ? "border-red-400" : ""}`}
            >
              <SelectValue placeholder={PROJECT_PLACEHOLDER}>
                {(value: string | null) =>
                  projectOptions.find((o) => o.value === value)?.label ??
                  PROJECT_PLACEHOLDER
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent
              alignItemWithTrigger={false}
              className="w-auto min-w-[16rem]"
            >
              {projectOptions.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.projectType && (
            <p className="text-xs text-red-500">{errors.projectType.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder={
            isAudit
              ? "Votre métier, et l’adresse de votre site actuel (ou le nom de votre entreprise s’il n’y a pas de site)"
              : "Décrivez votre projet, votre activité, vos objectifs..."
          }
          {...register("message")}
          className={errors.message ? "border-red-400" : ""}
        />
        {errors.message && (
          <p className="text-xs text-red-500">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={status === "loading"}
        className="h-12 w-full bg-[#C2410C] text-white hover:bg-[#9A3412] font-semibold"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="mr-2 size-4" />
            {isAudit ? freeAudit.cta : "Envoyer ma demande"}
          </>
        )}
      </Button>

      <p className="text-xs leading-relaxed text-[#71717A]">
        En envoyant ce formulaire, vous acceptez que vos donn&eacute;es soient
        utilis&eacute;es uniquement pour traiter votre demande. Elles ne sont
        jamais revendues.{" "}
        <Link
          href="/politique-confidentialite"
          className="underline underline-offset-2 hover:text-[#FF6B2C]"
        >
          Politique de confidentialit&eacute;
        </Link>
        .
      </p>
    </form>
  );
}
