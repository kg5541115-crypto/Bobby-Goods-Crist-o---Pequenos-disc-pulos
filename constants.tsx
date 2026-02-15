import React from 'react';
import { Feature, PricingPlan, FAQItem } from './types';

export const FEATURES: Feature[] = [
  {
    title: "App Bobby Goods Cristão",
    description: "Um aplicativo completo e interativo para pintar e aprender princípios bíblicos.",
    icon: "🎨"
  },
  {
    title: "Histórias Bíblicas",
    description: "Aprenda sobre Noé, Davi, Jesus e muitos outros com textos simples e educativos.",
    icon: "📖"
  },
  {
    title: "Pinte no Celular ou Tablet",
    description: "Ferramentas mágicas para colorir direto na tela, perfeito para qualquer momento.",
    icon: "📱"
  },
  {
    title: "Baixe e Imprima",
    description: "Prefere o papel? Baixe o material completo em PDF de alta qualidade para pintar em casa.",
    icon: "🖨️"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "basic",
    name: "Apenas Material (PDF)",
    price: 10.00,
    features: [
      "PDFs em alta resolução",
      "Material Bíblico Completo",
      "Acesso vitalício aos arquivos",
      "Suporte via E-mail"
    ],
    missingFeatures: [
      "Acesso ao Aplicativo Interativo",
      "Histórias Bíblicas no App",
      "Pintura Digital no Celular/Tablet"
    ],
    buttonText: "QUERO OS DESENHOS",
    checkoutUrl: "https://pay.kirvano.com/99ce7c7d-ce3c-4901-b1e1-4f608553df2b"
  },
  {
    id: "premium",
    name: "App Completo + PDF",
    price: 17.90,
    recommended: true,
    features: [
      "Acesso Total ao App Interativo",
      "Histórias Bíblicas Ilustradas",
      "Pinte no Celular e Tablet",
      "Ferramenta de Pintura Digital",
      "Todos os PDFs para Impressão",
      "Acesso Vitalício"
    ],
    buttonText: "ACESSO COMPLETO AGORA!",
    checkoutUrl: "https://pay.kirvano.com/2308db0d-ecc6-4ddd-9ad4-aba2ed5036bc"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Como recebo o acesso?",
    answer: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com os dados de acesso ao app e os links para download."
  },
  {
    question: "O app funciona em quais dispositivos?",
    answer: "Celular (Android/iOS), Tablet, iPad ou computador. A diversão não para!"
  },
  {
    question: "O pagamento é seguro?",
    answer: "Sim! Utilizamos criptografia de ponta para garantir que seus dados e sua compra estejam 100% protegidos."
  },
  {
    question: "O acesso é para sempre?",
    answer: "Sim! Você paga uma única vez e o material/app é seu para sempre, sem mensalidades."
  }
];