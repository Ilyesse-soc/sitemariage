# Miroir Alliance — E-commerce Mariage

Site e-commerce haut de gamme pour porte alliances miroir personnalisé.

## Stack technique
- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Framer Motion**
- **Stripe** (paiement)

## Pages
- `/` — Homepage avec Hero, Features, Galerie, Témoignages, CTA
- `/product` — Configurateur produit avec aperçu miroir en temps réel
- `/how-it-works` — Les 4 étapes du processus
- `/about` — Histoire de la marque
- `/contact` — Formulaire de contact
- `/checkout` — Récapitulatif de commande
- `/success` — Page de confirmation post-paiement

---

## Déploiement sur Vercel

### 1. Prérequis
- Compte [Vercel](https://vercel.com)
- Compte [Stripe](https://stripe.com) (test ou production)
- Node.js 18+

### 2. Installation locale
```bash
npm install
cp .env.example .env.local
# Remplissez les variables dans .env.local
npm run dev
```

### 3. Configuration Stripe
1. Allez sur [dashboard.stripe.com](https://dashboard.stripe.com)
2. Récupérez vos clés API (section **Developers > API keys**)
3. Clé secrète → `STRIPE_SECRET_KEY`
4. Clé publique → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

### 4. Déploiement Vercel
```bash
# Via CLI
npm i -g vercel
vercel --prod

# Ou via GitHub :
# 1. Push ce repo sur GitHub
# 2. Importez sur vercel.com/new
# 3. Ajoutez les variables d'environnement dans Settings > Environment Variables
```

### 5. Variables d'environnement sur Vercel
Dans **Settings > Environment Variables** de votre projet Vercel :

| Variable | Valeur |
|----------|--------|
| `STRIPE_SECRET_KEY` | `sk_live_...` (production) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` |
| `NEXT_PUBLIC_BASE_URL` | `https://votre-domaine.vercel.app` |

### 6. Domaine personnalisé
Dans Vercel : **Settings > Domains > Add Domain**

---

## Personnalisation

### Couleurs
Modifiez `tailwind.config.ts` pour ajuster la palette.

### Contenu
- Textes : directement dans les composants `src/components/sections/`
- Prix : `src/app/product/page.tsx` (variable `price: 59`)
- Livraison offerte : seuil modifiable dans `src/app/api/checkout/route.ts`

### Images
Remplacez les URLs Unsplash dans `GallerySection.tsx` et `AboutPage.tsx` par vos propres photos.

### Email de confirmation
Intégrez un service comme **Resend** ou **SendGrid** dans le webhook Stripe pour envoyer des emails personnalisés.

---

## Structure du projet
```
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Layout global + SEO
│   ├── globals.css           # Styles globaux
│   ├── product/page.tsx      # Page produit + configurateur
│   ├── how-it-works/page.tsx # Comment ça marche
│   ├── about/page.tsx        # À propos
│   ├── contact/page.tsx      # Contact
│   ├── checkout/page.tsx     # Panier / checkout
│   ├── success/page.tsx      # Confirmation commande
│   └── api/checkout/route.ts # API Stripe
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── CTASection.tsx
│   └── ui/
│       ├── CartProvider.tsx   # Context panier
│       ├── CartDrawer.tsx     # Tiroir panier
│       └── MirrorVisual.tsx   # Rendu SVG miroir
```
