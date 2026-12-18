"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { Button } from "./ui";
import { Field } from "./form";

export type SimpleField = { id: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select"; options?: string[]; required?: boolean; half?: boolean; hint?: string };

export function SimpleForm({ fields, submit, success }: { fields: SimpleField[]; submit: string; success: string }) {
  const [v, setV] = useState<Record<string, string>>({});
  const [err, setErr] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);

  if (ok) {
    return (
      <div className="rounded-md bg-ok-50 ring-1 ring-ok-200 p-6 flex gap-3" role="status">
        <CircleCheck className="size-6 shrink-0 text-ok" />
        <div><p className="font-semibold text-ink">{success}</p><p className="mt-1 text-[0.9rem] text-ink-3">Prototype: nothing was sent.</p></div>
      </div>
    );
  }
  return (
    <form noValidate className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => {
      e.preventDefault();
      const er: Record<string, string> = {};
      for (const f of fields) {
        const val = (v[f.id] ?? "").trim();
        if (f.required && !val) er[f.id] = `${f.label} is required.`;
        else if (f.type === "email" && val && !/^\S+@\S+\.\S+$/.test(val)) er[f.id] = "Enter a valid email address.";
      }
      setErr(er);
      if (!Object.keys(er).length) setOk(true);
    }}>
      {fields.map((f) => (
        <div key={f.id} className={f.half ? "" : "sm:col-span-2"}>
          <Field label={f.label} htmlFor={f.id} optional={!f.required} error={err[f.id]} hint={f.hint}>
            {f.type === "textarea" ? (
              <textarea id={f.id} className="field" value={v[f.id] ?? ""} onChange={(e) => setV({ ...v, [f.id]: e.target.value })} aria-invalid={!!err[f.id]} />
            ) : f.type === "select" ? (
              <select id={f.id} className="field" value={v[f.id] ?? ""} onChange={(e) => setV({ ...v, [f.id]: e.target.value })} aria-invalid={!!err[f.id]}>
                <option value="">Choose one</option>{f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input id={f.id} type={f.type ?? "text"} className="field" value={v[f.id] ?? ""} onChange={(e) => setV({ ...v, [f.id]: e.target.value })} aria-invalid={!!err[f.id]} />
            )}
          </Field>
        </div>
      ))}
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <Button type="submit" arrow>{submit}</Button>
        <span className="text-[0.85rem] text-ink-3">Protected by a security check in the live site.</span>
      </div>
    </form>
  );
}
