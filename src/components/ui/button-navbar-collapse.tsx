import { Button } from "@/components/ui/button";

export default function ButtonNavbarCollapse({ children }: { children: React.ReactNode }) {
  return (
    <Button
      variant="secondary"
      className="lg:hidden"
      size="icon"
      onClick={() => {
        document.getElementById("navbar-content")?.classList.toggle("h-0");
        document.getElementById("navbar-content")?.classList.toggle("hidden");
        document.getElementById("navbar-content")?.classList.toggle("flex");
      }}
    >
      {children}
    </Button>
  );
}
