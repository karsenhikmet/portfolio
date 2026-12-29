import { notFound } from "next/navigation";
import Proje, { projeMeta } from "@/components/Proje";
import { PROJE_ADLARI, type ProjeAdi } from "@/lib/projeler";

export const dynamicParams = false;
export const generateStaticParams = () => PROJE_ADLARI.map((ad) => ({ ad }));

const bul = async (params: Promise<{ ad: string }>) => {
  const { ad } = await params;
  if (!(PROJE_ADLARI as readonly string[]).includes(ad)) notFound();
  return ad as ProjeAdi;
};

export async function generateMetadata({ params }: { params: Promise<{ ad: string }> }) {
  return projeMeta("en", await bul(params));
}

export default async function Page({ params }: { params: Promise<{ ad: string }> }) {
  return <Proje dil="en" ad={await bul(params)} />;
}
