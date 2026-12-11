import { toast } from "sonner";

function legacyCopy(text: string): boolean {
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(el);
  return ok;
}

/** Copy text to the clipboard and show a subtle toast. */
export async function copyToClipboard(
  text: string,
  label = "Text"
): Promise<boolean> {
  let ok = false;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {
    // Permission denied or insecure context: fall back below.
  }

  if (!ok) {
    try {
      ok = legacyCopy(text);
    } catch {
      ok = false;
    }
  }

  if (ok) {
    toast.success(`${label} copied to clipboard`, { description: text });
  } else {
    toast.error(`Could not copy ${label.toLowerCase()}`, { description: text });
  }

  return ok;
}

/** Trigger a download for a same-origin file such as /Shaik_Kamil_Resume.pdf. */
export function downloadFile(href: string, fileName: string): void {
  const a = document.createElement("a");
  a.href = href;
  a.download = fileName;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
