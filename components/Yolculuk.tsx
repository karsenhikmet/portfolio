"use client";

import { useEffect } from "react";
import { baslat } from "@/lib/yolculuk";

export default function Yolculuk() {
  useEffect(baslat, []);
  return null;
}
