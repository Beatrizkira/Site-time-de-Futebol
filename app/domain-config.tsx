"use client"

import { useEffect } from "react"

export default function DomainConfig() {
  useEffect(() => {
    // Este código é apenas para demonstração
    // Ele simula a URL personalizada no título da aba do navegador
    document.title = "Nova União Futebol Clube | novauniaofutclube.com"

    // Em um ambiente de produção, você não precisaria deste código
    // pois o domínio real seria configurado no provedor de hospedagem
  }, [])

  return null
}
