"use client";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export default function RegionItem({ title, count }:any) {
    const [bg, setBg] = useState(false);

    return (
        <div
            style={{ backgroundColor: bg ? "white" : "#F9FAFB" }}
            className="flex mb-2 p-[13px_30px] rounded-2xl items-center justify-between"
        >
            <div className="flex gap-5">
                <Checkbox checked={bg} onCheckedChange={(v) => setBg(v == true)} />
                <p>{title}</p>
            </div>

            <p>{count}</p>
        </div>
    );
}
