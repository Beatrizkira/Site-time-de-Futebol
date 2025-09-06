import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Nova União Futebol Clube | novauniaofutclube.com",
  description: "Site oficial do Nova União Futebol Clube - Paixão, determinação e espírito de equipe",
  icons: {
    icon: "/favicon.ico",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="canonical" href="https://novauniaofutclube.com" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
