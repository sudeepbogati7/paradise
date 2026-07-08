import ParadiseNavbar from "@/components/paradise/Navbar";

/**
 * Site header — delegates to the Paradise Adventure navbar.
 * `subpage` is accepted for backwards compatibility with older call sites
 * (the Paradise nav always uses absolute `/#anchor` hrefs, so no resolution
 * is needed any more).
 */
export default function Navbar({
  overDark = false,
  subpage: _subpage = false,
}: {
  overDark?: boolean;
  subpage?: boolean;
}) {
  return <ParadiseNavbar overDark={overDark} />;
}
