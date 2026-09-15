import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomeClient from "@/components/sections/home/HomeClient";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Deepak Kushwaha | CTO & AI-Native SaaS Leader" },
  alternates: { canonical: SITE_URL },
  description:
    "Deepak Kushwaha — CTO at Metis Labs and AI Architect with 9+ years building production AI systems, RAG pipelines, LangChain agents, and SaaS platforms. Based in Mumbai, India.",
  keywords: [
    "Deepak Kushwaha",
    "Deepak Kushwaha CTO",
    "Deepak Kushwaha Metis Labs",
    "Deepak Kushwaha AI architect",
    "Deepak Kushwaha engineering leader",
    "AI Architect Mumbai",
    "AI Engineer India",
    "Engineering Leader India",
    "Head of Engineering Mumbai",
    "CTO India Mumbai",
    "RAG pipeline expert",
    "LangChain developer India",
    "AI SaaS architect India",
    "top AI engineer India",
    "mock interview AI engineer",
    "engineering manager India",
  ],
  openGraph: {
    title: "Deepak Kushwaha | CTO & AI Architect | Mumbai",
    description:
      "CTO & AI Architect with 9+ years building AI-native SaaS platforms. Expert in RAG pipelines, LangChain, and scaling engineering teams.",
    url: SITE_URL,
  },
};

export default function RootPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HomeClient />
      </main>
      <Footer />
    </>
  );
}
