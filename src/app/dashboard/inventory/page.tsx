
"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Edit2, Package, Search, Plus, Filter, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const initialProducts = [
  { id: "PRD-101", name: "Artisan Sourdough", division: "Bakery", price: 3500, stock: 12, outOfStock: false, image: "https://picsum.photos/seed/bakery1/100/100" },
  { id: "PRD-102", name: "Macaron Box (12)", division: "Bakery", price: 15000, stock: 45, outOfStock: false, image: "https://picsum.photos/seed/bakery2/100/100" },
  { id: "PRD-201", name: "Wagyu Ribeye Steak", division: "Supermarket", price: 42000, stock: 8, outOfStock: false, image: "https://picsum.photos/seed/market1/100/100" },
  { id: "PRD-202", name: "Premium Olive Oil", division: "Supermarket", price: 12500, stock: 0, outOfStock: true, image: "https://picsum.photos/seed/market2/100/100" },
  { id: "PRD-301", name: "Chef's Tasting Menu", division: "Dining", price: 35000, stock: 50, outOfStock: false, image: "https://picsum.photos/seed/dining1/100/100" },
  { id: "PRD-401", name: "VIP Lounge Pass", division: "Games", price: 5000, stock: 100, outOfStock: false, image: "https://picsum.photos/seed/games1/100/100" },
];

export default function InventoryPage() {
  const [products, setProducts] = useState(initialProducts);

  const toggleStock = (id: string) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, outOfStock: !p.outOfStock } : p
    ));
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Inventory</h1>
          <p className="text-muted-foreground mt-1 font-code text-xs uppercase tracking-wider">SKU Management & Stock Levels</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-slate-900 border-white/5 text-xs h-9">
            Inventory Report
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-xs h-9">
            <Plus className="w-4 h-4 mr-2" /> Add Product
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Total SKU Count</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold font-code text-white">{products.length}</h3>
            <span className="text-[10px] text-emerald-500 font-bold uppercase">+2 this week</span>
          </div>
        </div>
        <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Low Stock Items</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold font-code text-red-500">4</h3>
            <span className="text-[10px] text-red-500/50 font-bold uppercase">Action Required</span>
          </div>
        </div>
        <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Inventory Value</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold font-code text-accent">₦4.2M</h3>
            <span className="text-[10px] text-accent/50 font-bold uppercase">Estimated</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-white/5 rounded-xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/5 bg-slate-950/30 flex items-center justify-between">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search products..." 
              className="pl-10 bg-slate-950 border-white/10 h-9 text-xs"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-slate-900 border-white/5 text-[10px] font-bold uppercase tracking-widest">
              <Filter className="w-3.5 h-3.5 mr-2" /> Filter
            </Button>
          </div>
        </div>
        <Table>
          <TableHeader className="bg-slate-950/50">
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-[80px]">Image</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Product</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Division</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Price (₦)</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Status</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Stock</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">In Stock</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="border-white/5 hover:bg-white/[0.01] transition-colors">
                <TableCell>
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 relative bg-slate-800">
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                      fill 
                      className="object-cover grayscale hover:grayscale-0 transition-all"
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white">{product.name}</span>
                    <span className="text-[10px] font-code text-muted-foreground uppercase">{product.id}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-slate-800 text-[10px] border-white/5">
                    {product.division}
                  </Badge>
                </TableCell>
                <TableCell className="font-code text-white">
                  {product.price.toLocaleString()}
                </TableCell>
                <TableCell>
                  {product.outOfStock ? (
                    <Badge variant="outline" className="bg-red-500/10 text-red-500 border-none text-[10px]">Out of Stock</Badge>
                  ) : (
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-none text-[10px]">Available</Badge>
                  )}
                </TableCell>
                <TableCell className="font-code text-white">
                  {product.stock}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                      <Edit2 className="w-3.5 h-3.5" />
                    </Button>
                    <Switch 
                      checked={!product.outOfStock} 
                      onCheckedChange={() => toggleStock(product.id)}
                      className="data-[state=checked]:bg-emerald-500"
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
