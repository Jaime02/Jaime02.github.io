import { Button } from "@/components/ui/button";

export default function ButtonNavbarCollapse({ children }: { children: React.ReactNode }) {
  return (
    <Button
      variant="secondary"
      className="lg:hidden"
      size="icon"
      onClick={() => {
        const navbar = document.getElementById("navbar-content");
        if (!navbar) return;
        navbar.classList.toggle("h-0");
        navbar.classList.toggle("h-auto");
        navbar.classList.toggle("mt-0");
        navbar.classList.toggle("mt-4");
      }}
    >
      {children}
    </Button>
  );
}
