import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Trash2, Plus, Edit2, Tag, Folder, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Taxonomy, Term } from "@shared/catalog-schema";
import { apiRequest } from "@/lib/queryClient";

export default function CatalogAdmin() {
  const qc = useQueryClient();
  const { toast } = useToast();
  const [selectedTax, setSelectedTax] = useState<Taxonomy | null>(null);
  const [editTax, setEditTax] = useState<Taxonomy | null>(null);
  const [editTerm, setEditTerm] = useState<(Term & { product_count?: number }) | null>(null);
  const [showTaxForm, setShowTaxForm] = useState(false);
  const [showTermForm, setShowTermForm] = useState(false);
  const [assignProductId, setAssignProductId] = useState("");
  const [assignTermId, setAssignTermId] = useState<number | null>(null);
  const [productSearch, setProductSearch] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // ── Data ──────────────────────────────────────────────────────────────────
  const { data: taxonomies = [] } = useQuery<Taxonomy[]>({ queryKey: ["/api/admin/catalog/taxonomies"] });

  const { data: terms = [] } = useQuery<(Term & { product_count: number })[]>({
    queryKey: [`/api/admin/catalog/taxonomies/${selectedTax?.id}/terms`],
    enabled: !!selectedTax,
  });

  const { data: productTerms = [] } = useQuery<any[]>({
    queryKey: [`/api/admin/catalog/products/${selectedProductId}/terms`],
    enabled: !!selectedProductId,
  });

  const { data: searchResults = [] } = useQuery<any[]>({
    queryKey: [`/api/admin/catalog/search-products?q=${productSearch}`],
    enabled: productSearch.length > 1,
  });

  // ── Mutations ─────────────────────────────────────────────────────────────
  const createTaxMut = useMutation({
    mutationFn: (body: any) => apiRequest("POST", "/api/admin/catalog/taxonomies", body),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["/api/admin/catalog/taxonomies"] }); setShowTaxForm(false); toast({ title: "Taxonomy created" }); },
    onError: () => toast({ title: "Error", variant: "destructive" }),
  });
  const updateTaxMut = useMutation({
    mutationFn: ({ id, body }: any) => apiRequest("PUT", `/api/admin/catalog/taxonomies/${id}`, body),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["/api/admin/catalog/taxonomies"] }); setEditTax(null); toast({ title: "Taxonomy updated" }); },
    onError: () => toast({ title: "Error", variant: "destructive" }),
  });
  const deleteTaxMut = useMutation({
    mutationFn: (id: number) => apiRequest("DELETE", `/api/admin/catalog/taxonomies/${id}`),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["/api/admin/catalog/taxonomies"] }); setSelectedTax(null); toast({ title: "Taxonomy deleted" }); },
    onError: () => toast({ title: "Error", variant: "destructive" }),
  });
  const createTermMut = useMutation({
    mutationFn: (body: any) => apiRequest("POST", `/api/admin/catalog/taxonomies/${selectedTax?.id}/terms`, body),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [`/api/admin/catalog/taxonomies/${selectedTax?.id}/terms`] }); setShowTermForm(false); toast({ title: "Term created" }); },
    onError: () => toast({ title: "Error", variant: "destructive" }),
  });
  const updateTermMut = useMutation({
    mutationFn: ({ id, body }: any) => apiRequest("PUT", `/api/admin/catalog/terms/${id}`, body),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [`/api/admin/catalog/taxonomies/${selectedTax?.id}/terms`] }); setEditTerm(null); toast({ title: "Term updated" }); },
    onError: () => toast({ title: "Error", variant: "destructive" }),
  });
  const deleteTermMut = useMutation({
    mutationFn: (id: number) => apiRequest("DELETE", `/api/admin/catalog/terms/${id}`),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [`/api/admin/catalog/taxonomies/${selectedTax?.id}/terms`] }); toast({ title: "Term deleted" }); },
    onError: () => toast({ title: "Error", variant: "destructive" }),
  });
  const assignTermMut = useMutation({
    mutationFn: ({ productId, body }: any) => apiRequest("POST", `/api/admin/catalog/products/${productId}/terms`, body),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [`/api/admin/catalog/products/${selectedProductId}/terms`] }); toast({ title: "Term assigned" }); },
    onError: () => toast({ title: "Error", variant: "destructive" }),
  });
  const removeTermMut = useMutation({
    mutationFn: ({ productId, termId }: any) => apiRequest("DELETE", `/api/admin/catalog/products/${productId}/terms/${termId}`),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [`/api/admin/catalog/products/${selectedProductId}/terms`] }); toast({ title: "Term removed" }); },
    onError: () => toast({ title: "Error", variant: "destructive" }),
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Catalog Admin</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage taxonomies, terms, and product assignments</p>
      </div>

      <Tabs defaultValue="taxonomies">
        <TabsList>
          <TabsTrigger value="taxonomies">Taxonomies &amp; Terms</TabsTrigger>
          <TabsTrigger value="assignments">Product Assignments</TabsTrigger>
        </TabsList>

        {/* ── Taxonomies Tab ───────────────────────────────────────────────────── */}
        <TabsContent value="taxonomies" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Taxonomy list */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Taxonomies</h2>
                <Button size="sm" variant="outline" onClick={() => setShowTaxForm(true)} data-testid="button-add-taxonomy">
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </div>
              <div className="space-y-1">
                {taxonomies.map((tax) => (
                  <button
                    key={tax.id}
                    onClick={() => setSelectedTax(tax)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm text-left transition-colors ${
                      selectedTax?.id === tax.id ? "bg-primary/10 text-primary" : "hover:bg-accent"
                    }`}
                    data-testid={`taxonomy-item-${tax.id}`}
                  >
                    <span className="flex items-center gap-2">
                      {tax.type === "tag" ? <Tag className="h-3.5 w-3.5" /> : <Folder className="h-3.5 w-3.5" />}
                      {tax.name}
                    </span>
                    <div className="flex items-center gap-1">
                      <Badge variant="outline" className="text-[10px] px-1">{tax.type}</Badge>
                      <button
                        onClick={(e) => { e.stopPropagation(); setEditTax(tax); }}
                        className="p-0.5 hover:text-primary"
                        data-testid={`button-edit-taxonomy-${tax.id}`}
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); if (confirm("Delete this taxonomy and all its terms?")) deleteTaxMut.mutate(tax.id); }}
                        className="p-0.5 hover:text-destructive"
                        data-testid={`button-delete-taxonomy-${tax.id}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </button>
                ))}
                {taxonomies.length === 0 && (
                  <p className="text-muted-foreground text-sm px-3">No taxonomies yet.</p>
                )}
              </div>
            </div>

            {/* Terms list */}
            <div className="lg:col-span-2 space-y-3">
              {selectedTax ? (
                <>
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                      Terms — {selectedTax.name}
                    </h2>
                    <Button size="sm" variant="outline" onClick={() => setShowTermForm(true)} data-testid="button-add-term">
                      <Plus className="h-4 w-4 mr-1" /> Add Term
                    </Button>
                  </div>
                  <div className="space-y-1">
                    {terms.map((term) => (
                      <div
                        key={term.id}
                        className="flex items-center justify-between px-3 py-2.5 border rounded-md text-sm"
                        data-testid={`term-item-${term.id}`}
                      >
                        <div>
                          <span className="font-medium">{term.name}</span>
                          <span className="text-muted-foreground ml-2 text-xs">/{term.slug}</span>
                          {term.product_count > 0 && (
                            <Badge variant="secondary" className="ml-2 text-[10px] px-1.5">{term.product_count} products</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <button onClick={() => setEditTerm(term)} className="p-1 hover:text-primary" data-testid={`button-edit-term-${term.id}`}>
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => { if (confirm("Delete this term?")) deleteTermMut.mutate(term.id); }}
                            className="p-1 hover:text-destructive"
                            data-testid={`button-delete-term-${term.id}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {terms.length === 0 && <p className="text-muted-foreground text-sm px-3">No terms yet.</p>}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
                  <p>Select a taxonomy to manage its terms.</p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {/* ── Assignments Tab ──────────────────────────────────────────────────── */}
        <TabsContent value="assignments" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Product search */}
            <div className="space-y-3">
              <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Search Product</h2>
              <Input
                placeholder="Search by make, model, color..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                data-testid="input-product-search"
              />
              <div className="space-y-1 max-h-80 overflow-y-auto">
                {searchResults.map((p: any) => (
                  <button
                    key={p._id}
                    onClick={() => setSelectedProductId(p._id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-left transition-colors ${
                      selectedProductId === p._id ? "bg-primary/10 text-primary" : "hover:bg-accent"
                    }`}
                    data-testid={`product-search-result-${p._id}`}
                  >
                    {p.imageUrl && (
                      <img src={p.imageUrl} className="h-8 w-12 object-cover rounded-sm shrink-0" />
                    )}
                    <span className="truncate">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Assigned terms */}
            <div className="space-y-3">
              <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                Assigned Terms {selectedProductId && `(${selectedProductId.slice(0, 8)}…)`}
              </h2>
              {selectedProductId ? (
                <>
                  <div className="space-y-1 max-h-48 overflow-y-auto">
                    {productTerms.map((t: any) => (
                      <div key={t.id} className="flex items-center justify-between px-3 py-2 border rounded-md text-sm">
                        <span>
                          <span className="text-muted-foreground text-xs">{t.taxonomy_name} /</span>{" "}
                          <span className="font-medium">{t.name}</span>
                          {t.is_primary && <Badge className="ml-2 text-[10px] px-1">Primary</Badge>}
                        </span>
                        <button
                          onClick={() => removeTermMut.mutate({ productId: selectedProductId, termId: t.id })}
                          className="p-1 hover:text-destructive"
                          data-testid={`button-remove-term-${t.id}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                    {productTerms.length === 0 && <p className="text-muted-foreground text-sm px-3">No terms assigned.</p>}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Assign term</p>
                    <Select onValueChange={(v) => setAssignTermId(Number(v))}>
                      <SelectTrigger data-testid="select-assign-term">
                        <SelectValue placeholder="Select taxonomy term..." />
                      </SelectTrigger>
                      <SelectContent>
                        {taxonomies.map((tax) => (
                          <div key={tax.id}>
                            <p className="px-2 pt-2 pb-1 text-xs font-semibold text-muted-foreground uppercase">{tax.name}</p>
                            {/* We can't load terms per taxonomy in SelectContent easily; use top-level query */}
                          </div>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">Use Taxonomies tab to find term IDs, then enter directly:</p>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Term ID"
                        type="number"
                        className="w-28"
                        onChange={(e) => setAssignTermId(Number(e.target.value))}
                        data-testid="input-term-id"
                      />
                      <Button
                        size="sm"
                        disabled={!assignTermId}
                        onClick={() => {
                          if (!assignTermId || !selectedProductId) return;
                          assignTermMut.mutate({ productId: selectedProductId, body: { term_id: assignTermId, is_primary: false } });
                        }}
                        data-testid="button-assign-term"
                      >
                        Assign
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={!assignTermId}
                        onClick={() => {
                          if (!assignTermId || !selectedProductId) return;
                          assignTermMut.mutate({ productId: selectedProductId, body: { term_id: assignTermId, is_primary: true } });
                        }}
                        data-testid="button-assign-term-primary"
                      >
                        Assign Primary
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground text-sm">Search and select a product first.</p>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* ── Taxonomy Create/Edit Dialog ─────────────────────────────────────── */}
      <TaxonomyDialog
        open={showTaxForm || !!editTax}
        initial={editTax}
        onClose={() => { setShowTaxForm(false); setEditTax(null); }}
        onSave={(body: any) => {
          if (editTax) updateTaxMut.mutate({ id: editTax.id, body });
          else createTaxMut.mutate(body);
        }}
      />

      {/* ── Term Create/Edit Dialog ─────────────────────────────────────────── */}
      <TermDialog
        open={showTermForm || !!editTerm}
        initial={editTerm}
        terms={terms}
        onClose={() => { setShowTermForm(false); setEditTerm(null); }}
        onSave={(body: any) => {
          if (editTerm) updateTermMut.mutate({ id: editTerm.id, body });
          else createTermMut.mutate(body);
        }}
      />
    </div>
  );
}

function TaxonomyDialog({ open, initial, onClose, onSave }: any) {
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [desc, setDesc] = useState(initial?.description ?? "");
  const [type, setType] = useState<string>(initial?.type ?? "category");

  useEffect(() => {
    setName(initial?.name ?? ""); setSlug(initial?.slug ?? "");
    setDesc(initial?.description ?? ""); setType(initial?.type ?? "category");
  }, [initial, open]);

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Taxonomy" : "New Taxonomy"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div><Label>Name *</Label><Input value={name} onChange={(e) => setName(e.target.value)} data-testid="input-taxonomy-name" /></div>
          <div><Label>Slug (auto-generated if blank)</Label><Input value={slug} onChange={(e) => setSlug(e.target.value)} data-testid="input-taxonomy-slug" /></div>
          <div><Label>Description</Label><Textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={2} /></div>
          <div>
            <Label>Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger data-testid="select-taxonomy-type"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="category">Category (hierarchical)</SelectItem>
                <SelectItem value="tag">Tag (flat)</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={() => onSave({ name, slug: slug || undefined, description: desc || undefined, type })} data-testid="button-save-taxonomy">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function TermDialog({ open, initial, terms, onClose, onSave }: any) {
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [desc, setDesc] = useState(initial?.description ?? "");
  const [parentId, setParentId] = useState<string>(initial?.parent_id ? String(initial.parent_id) : "none");
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title ?? "");
  const [seoDesc, setSeoDesc] = useState(initial?.seo_description ?? "");
  const [seoKw, setSeoKw] = useState(initial?.seo_keywords ?? "");

  useEffect(() => {
    setName(initial?.name ?? ""); setSlug(initial?.slug ?? "");
    setDesc(initial?.description ?? ""); setParentId(initial?.parent_id ? String(initial.parent_id) : "none");
    setSeoTitle(initial?.seo_title ?? ""); setSeoDesc(initial?.seo_description ?? ""); setSeoKw(initial?.seo_keywords ?? "");
  }, [initial, open]);

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Term" : "New Term"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div><Label>Name *</Label><Input value={name} onChange={(e) => setName(e.target.value)} data-testid="input-term-name" /></div>
          <div><Label>Slug (auto-generated if blank)</Label><Input value={slug} onChange={(e) => setSlug(e.target.value)} /></div>
          <div><Label>Description</Label><Textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={2} /></div>
          <div>
            <Label>Parent Term</Label>
            <Select value={parentId} onValueChange={setParentId}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None (top level)</SelectItem>
                {terms.filter((t: any) => t.id !== initial?.id).map((t: any) => (
                  <SelectItem key={t.id} value={String(t.id)}>{t.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Separator />
          <p className="text-sm font-medium text-muted-foreground">SEO Metadata</p>
          <div><Label>SEO Title</Label><Input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} /></div>
          <div><Label>SEO Description</Label><Textarea value={seoDesc} onChange={(e) => setSeoDesc(e.target.value)} rows={2} /></div>
          <div><Label>Keywords (comma-separated)</Label><Input value={seoKw} onChange={(e) => setSeoKw(e.target.value)} /></div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            onClick={() => onSave({
              name, slug: slug || undefined, description: desc || undefined,
              parent_id: parentId === "none" ? null : Number(parentId),
              seo_title: seoTitle || undefined, seo_description: seoDesc || undefined,
              seo_keywords: seoKw || undefined,
            })}
            data-testid="button-save-term"
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
