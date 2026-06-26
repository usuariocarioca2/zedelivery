import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { corsHeaders } from "../_shared/cors.ts"

// Função Backend (Serveless) para SigiloPay PIX
serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { cart, userAddress, userWhatsApp, paymentMethod } = await req.json()

    if (!cart || cart.length === 0) {
      throw new Error("Carrinho vazio")
    }

    if (paymentMethod !== 'PIX') {
       throw new Error("No momento apenas PIX está ativado.")
    }

    // Calcula o total em reais
    const totalAmount = cart.reduce((acc: number, item: any) => acc + (item.price * item.qty), 0)

    const SIGILOPAY_PUBLIC_KEY = Deno.env.get('SIGILOPAY_PUBLIC_KEY')
    const SIGILOPAY_SECRET_KEY = Deno.env.get('SIGILOPAY_SECRET_KEY')
    
    if (!SIGILOPAY_PUBLIC_KEY || !SIGILOPAY_SECRET_KEY) {
      throw new Error("Chaves da SigiloPay não configuradas.")
    }

    const identifier = `ZD-${Date.now()}-${Math.floor(Math.random() * 1000)}`

    const sigiloPayload = {
      identifier: identifier,
      amount: totalAmount,
      client: {
        name: "Cliente Zé Delivery",
        email: "cliente@zedelivery.com",
        phone: "(11) 99999-9999",
        document: "091.157.510-31" // CPF Formatado
      },
      products: cart.map((item: any, index: number) => ({
        id: `PROD-${index}`,
        name: item.title,
        quantity: item.qty,
        price: item.price
      }))
    }

    const response = await fetch('https://app.sigilopay.com.br/api/v1/gateway/pix/receive', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-public-key': SIGILOPAY_PUBLIC_KEY,
        'x-secret-key': SIGILOPAY_SECRET_KEY
      },
      body: JSON.stringify(sigiloPayload)
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(`DEBUG SigiloPay: ${JSON.stringify(data)}`)
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        transaction_id: data.transactionId,
        pix_code: data.pix?.code,
        qr_code_url: data.pix?.image
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    )

  } catch (error: any) {
    console.error("Erro na transação SigiloPay:", error)
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 },
    )
  }
})
