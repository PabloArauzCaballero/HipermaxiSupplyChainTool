import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { ScreenRouter } from "@/features/routing/screen-router";
import { COOKIE_NAME } from "@/lib/auth/session";
import { isAllowedPath } from "@/lib/auth/route-access";
import { verifySession } from "@/lib/auth/server-session";

export default async function ProtectedPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const store = await cookies();
  const user = await verifySession(store.get(COOKIE_NAME)?.value);
  if (!user) redirect("/login");
  const { slug } = await params;
  const path = `/${slug?.join("/") ?? ""}`;
  if (!isAllowedPath(path, user.roles)) redirect("/sin-permiso");
  return <AppShell user={user}><ScreenRouter slug={slug} user={user} /></AppShell>;
}
