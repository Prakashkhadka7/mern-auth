import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h1 className="text-4xl">There&apos;s no page here</h1>
      <p className="mb-8 mt-3 text-muted-foreground">The link may be old or mistyped.</p>
      <Button asChild size="lg"><Link to="/">Go to the home page</Link></Button>
    </div>
  );
}
