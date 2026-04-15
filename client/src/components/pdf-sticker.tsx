import { useEffect, useRef, useState } from "react";
import { Download, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PdfStickerProps {
  cartId: string;
  title: string;
}

const S3_BASE = "https://s3.amazonaws.com/prod.docs.s3/cart-window-stickers";

export function PdfSticker({ cartId, title }: PdfStickerProps) {
  const pdfUrl = `${S3_BASE}/${cartId}.pdf`;
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [pageCount, setPageCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const pdfDocRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPdf() {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc =
          `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

        const pdf = await pdfjsLib.getDocument({ url: pdfUrl, withCredentials: false }).promise;
        if (cancelled) return;

        pdfDocRef.current = pdf;
        setPageCount(pdf.numPages);
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    }

    loadPdf();
    return () => { cancelled = true; };
  }, [pdfUrl]);

  useEffect(() => {
    if (pageCount === 0 || !pdfDocRef.current) return;
    let cancelled = false;

    async function renderPages() {
      const pdf = pdfDocRef.current;
      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        if (cancelled) return;
        const page = await pdf.getPage(pageNum);
        if (cancelled) return;

        const viewport = page.getViewport({ scale: 2 });
        const canvas = canvasRefs.current[pageNum - 1];
        if (!canvas) continue;

        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        await page.render({ canvasContext: ctx, viewport }).promise;
      }
      if (!cancelled) setLoading(false);
    }

    renderPages();
    return () => { cancelled = true; };
  }, [pageCount]);

  return (
    <div className="space-y-2">
      <div className="rounded-lg border overflow-hidden bg-card">
        {loading && !error && (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm">Loading window sticker…</p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-muted-foreground">
            <FileText className="h-8 w-8" />
            <p className="text-sm">Window sticker unavailable</p>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary underline"
            >
              Open PDF directly
            </a>
          </div>
        )}

        {pageCount > 0 && Array.from({ length: pageCount }).map((_, i) => (
          <canvas
            key={i}
            ref={(el) => { canvasRefs.current[i] = el; }}
            className={`w-full block ${loading ? "hidden" : ""}`}
            data-testid={`canvas-sticker-page-${i}`}
          />
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          <p className="text-sm font-semibold">Window Sticker (Monroney)</p>
        </div>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-window-sticker-download"
        >
          <Button variant="outline" size="sm">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Download
          </Button>
        </a>
      </div>
    </div>
  );
}
