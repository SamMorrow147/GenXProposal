import type { Metadata } from "next";
import { genxdirect } from "@/data/clients/genxdirect";
import ProposalLayout from "@/components/ProposalLayout";

export const metadata: Metadata = {
  title: `${genxdirect.client.name} ${genxdirect.client.proposalTitle}`,
  description: `${genxdirect.client.proposalTitle} for ${genxdirect.client.name}.`,
};

export default function Home() {
  return <ProposalLayout proposal={genxdirect} />;
}
