"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { buttonClass } from "@/lib/styles";
import { Icon } from "@/components/Icon";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
  textarea?: boolean;
};

export function InterestForm({
  endpoint,
  fields,
  submitLabel,
  successTitle,
  successBody,
}: {
  endpoint: string;
  fields: Field[];
  submitLabel: string;
  successTitle: string;
  successBody: React.ReactNode;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Record<string, string>>();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(values: Record<string, string>) {
    setStatus("idle");
    setMessage("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(data.error || "We could not send that. Email info@packagingschool.com and we will take it from there.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("The request did not go through. Check your connection, or email info@packagingschool.com.");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="success-panel"
          role="status"
        >
          <Icon name="circlecheck" />
          <h2>{successTitle}</h2>
          <p>{successBody}</p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="sr-only" aria-hidden>
            <label>
              Company website
              <input tabIndex={-1} autoComplete="off" {...register("companyWebsite")} />
            </label>
          </div>
          <div className="form-grid">
            {fields.map((field) => (
              <div key={field.name} className={`field${field.textarea ? " full" : ""}`}>
                <label htmlFor={field.name}>
                  {field.label}
                  {field.required ? " *" : ""}
                </label>
                {field.textarea ? (
                  <textarea
                    id={field.name}
                    rows={5}
                    aria-invalid={Boolean(errors[field.name])}
                    {...register(field.name, { required: field.required ? "This field is required." : false })}
                  />
                ) : (
                  <input
                    id={field.name}
                    type={field.type || "text"}
                    aria-invalid={Boolean(errors[field.name])}
                    {...register(field.name, {
                      required: field.required ? "This field is required." : false,
                      pattern:
                        field.type === "email"
                          ? { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email." }
                          : undefined,
                    })}
                  />
                )}
                {errors[field.name] && (
                  <small role="alert">{String(errors[field.name]?.message)}</small>
                )}
              </div>
            ))}
          </div>
          {status === "error" && (
            <p className="form-error" style={{ display: "block" }} role="alert">
              {message}
            </p>
          )}
          <div className="form-foot">
            <button type="submit" className={buttonClass} disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : submitLabel}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
