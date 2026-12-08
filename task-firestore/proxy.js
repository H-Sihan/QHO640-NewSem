import { NextResponse } from "next/server";

export function proxy(request){
    if (request.nextUrl.pathname === "/dashboard"){
        return NextResponse.redirect(new URL("/tasks", request.url))
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard", "/tasks/:path*"]
}