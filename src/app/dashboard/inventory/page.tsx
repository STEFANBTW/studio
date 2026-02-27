"use client";

import { useRoles } from "@/context/role-context";
import { MOCK_PRODUCTS } from "@/app/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { GamesModule, WaterModule, BakeryModule } from "@/components/dashboard/division-modules";
import { Box, Package, ShieldCheck, TrendingUp, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
};

export default function InventoryPage() {
  const { division, role } = useRoles();

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    division === 'global' ? true : p.division === division
  );

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto pb-20">
      <motion.div 
        {...fadeInUp}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tighter">Inventory Master</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            {division === 'global' ? "Cross-division SKU oversight." : `Operational stock control for ${division} nodes.`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Bulk Price Update" variant="outline" />
          <ActionGuard sensitivity="low" actionLabel="Add SKU" />
        </div>
      </motion.div>

      {/* Division Specific Special Modules */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.3 }}>
        {division === 'games' && <GamesModule />}
        {division === 'water' && <WaterModule />}
        {division === 'bakery' && <BakeryModule />}
      </motion.div>

      {/* Standard Product Table */}
      <motion.div 
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.6 }}
        className="bg-slate-900/40 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl"
      >
        <div className="p-6 border-b border-white/5 bg-slate-950/40 flex items-center justify-between">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search SKUs, categories, tags..." 
              className="pl-10 bg-slate-950 border-white/10 h-10 text-xs focus:ring-primary"
            />
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest border-white/10 bg-white/5">
              {filteredProducts.length} Total SKUs
            </Badge>
          </div>
        </div>
        <Table>
          <TableHeader className="bg-slate-950/50">
            <TableRow className="border-white/5">
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">SKU ID</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Product</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Category</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Price</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Stock</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary text-right">Moderation</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product, idx) => (
              <TableRow 
                key={product.id} 
                className="border-white/5 hover:bg-white/[0.02] transition-colors"
              >
                <TableCell className="font-code font-bold text-white">{product.id}</TableCell>
                <TableCell className="font-bold text-white">{product.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-slate-800 text-[10px] uppercase border-white/5">
                    {product.category}
                  </Badge>
                </TableCell>
                <TableCell className="font-code text-white">₦{product.price.toLocaleString()}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold ${product.stock < 10 ? 'text-red-500' : 'text-slate-300'}`}>
                      {product.stock}
                    </span>
                    {product.stock < 10 && <Badge className="bg-red-500/10 text-red-500 border-none text-[8px]">Low</Badge>}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <ActionGuard 
                      sensitivity={product.sensitivity as 'low' | 'high'} 
                      actionLabel="Adjust" 
                      size="sm"
                      variant="ghost"
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </motion.div>
    </div>
  );
}
