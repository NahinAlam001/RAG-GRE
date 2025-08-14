
import { Icons } from "@/components/icons";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-secondary p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
           <Icons.logo className="h-10 w-auto" />
        </div>
        {children}
      </div>
    </div>
  );
}
