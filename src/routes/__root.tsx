import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { NettiMascot } from "@/components/NettiMascot";
import { MascotChatProvider } from "@/components/mascot-chat";
import appCss from "../styles.css?url";

// Netti stays off the legal pages.
function Mascot() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return /^\/(impressum|datenschutz)/.test(path) ? null : <NettiMascot />;
}

const THEME_BOOT = `try{localStorage.removeItem("pran-seva-theme");delete document.documentElement.dataset.theme;}catch(e){}`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ethical dog grooming in Berlin | Prani-Seva" },
      {
        name: "description",
        content:
          "Gentle dog grooming for nervous dogs in Berlin. Rescue dog grooming, low-stress dog grooming, and holistic dog wellbeing at Prani-Seva. Reiki for dogs in Berlin is optional and complementary.",
      },
      { name: "theme-color", content: "#f4efe6" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,520;9..144,640&family=Outfit:wght@420;520;640;720&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <MascotChatProvider>
          <Mascot />
        </MascotChatProvider>
        <Scripts />
      </body>
    </html>
  ),
});
