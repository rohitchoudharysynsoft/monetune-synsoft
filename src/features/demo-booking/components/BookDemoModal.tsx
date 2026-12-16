import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, CheckCircle2, Calendar } from "lucide-react";
import { MonetunesMark } from "@/components/icons";
import { Button } from "@/components/_ui";

interface BookDemoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookDemoModal({ open, onOpenChange }: BookDemoModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Label");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      window.setTimeout(() => {
        setSubmitted(false);
        setName("");
        setEmail("");
      }, 200);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/12 bg-[#111115] p-6 shadow-2xl shadow-black/80 focus:outline-none">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <MonetunesMark className="h-6 w-6 text-brand-crimson" />
              <Dialog.Title className="text-lg font-bold tracking-tight text-white">
                {submitted ? "Demo request received" : "Book a Monetunes demo"}
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close modal"
                className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="mt-2 text-sm text-zinc-400">
            {submitted
              ? "Thanks — our partnerships team will follow up with a tailored catalog audit walkthrough."
              : "See how Monetunes reconciles black box publishing royalties across 200+ global societies for your roster."}
          </Dialog.Description>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-brand-crimson/35 bg-brand-crimson-soft/60 p-5 text-center">
              <CheckCircle2 className="mx-auto h-9 w-9 text-brand-crimson" />
              <p className="mt-3 text-sm font-semibold text-white">
                We’ve queued your walkthrough, {name}.
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Confirmation sent to{" "}
                <span className="text-zinc-200">{email}</span> ({role}) — demo
                mode preview.
              </p>
              <Button
                onClick={() => handleClose(false)}
                className="mt-5 w-full py-2.5"
              >
                Back to hero
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="demo-name"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Full name
                </label>
                <input
                  id="demo-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 h-11 w-full rounded-md border border-white/15 bg-brand-surface px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-brand-crimson/75 focus:outline-none focus:ring-2 focus:ring-brand-crimson/25"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-email"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Work email
                </label>
                <input
                  id="demo-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@indielabel.com"
                  className="mt-1.5 h-11 w-full rounded-md border border-white/15 bg-brand-surface px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-brand-crimson/75 focus:outline-none focus:ring-2 focus:ring-brand-crimson/25"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-role"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Role
                </label>
                <select
                  id="demo-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-md border border-white/15 bg-brand-surface px-3 text-sm text-white focus:border-brand-crimson/75 focus:outline-none focus:ring-2 focus:ring-brand-crimson/25"
                >
                  <option value="Label">Record Label</option>
                  <option value="Publisher">Music Publisher</option>
                  <option value="Artist Manager">Artist Manager</option>
                  <option value="Independent Artist">Independent Artist</option>
                </select>
              </div>

              <Button type="submit" className="mt-2 h-11 w-full">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request walkthrough
              </Button>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
