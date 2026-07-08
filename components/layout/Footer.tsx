import ParadiseFooter from "@/components/paradise/Footer";

/** Site footer — delegates to the Paradise Adventure footer. */
export default function Footer({ showNewsletter = false }: { showNewsletter?: boolean }) {
  return <ParadiseFooter showNewsletter={showNewsletter} />;
}
