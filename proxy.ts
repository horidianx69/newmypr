import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware(async (auth, req) => {
    const path = req.nextUrl.pathname;
    const isOpen = path === "/" || path.startsWith("/u/") || path.startsWith("/api/");
    if (!isOpen) await auth.protect();
});

export const config = {
    matcher: [
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|txt|xml)).*)",
        "/(api|trpc)(.*)",
        "/repo/:path*",
    ],
};