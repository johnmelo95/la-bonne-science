import { useEffect, useRef, useState } from "react";
import {
  ShoppingBag, Heart, Menu, X, Plus, Minus, Trash2, ArrowRight, ArrowLeft,
  Truck, Ruler, MessageCircle, Check, Search, Sparkles, Shirt,
  MapPin, Clock, ShieldCheck, ChevronRight, ChevronLeft, Home, RotateCcw, MousePointerClick,
  Pause, Play,
} from "lucide-react";
import logoA from "./assets/8c9ede77f8d57800-img-u7523418794209286755-1.png";
import logoB from "./assets/41c63f96db3954f0-img-u7523418794209286755-2.png";
import imgWantedLuffy from "./assets/c73be4400a1c6e84-img-u7543301174847723437-6.webp";
import imgMonsterTrio from "./assets/d769084ef89e9604-img-u7543301174847723437-8.webp";
import imgLuffyShadow from "./assets/3102b9fdc3b601ec-img-u7543301174847723437-9.webp";
import imgElephantSavane from "./assets/68946a21bd8ca277-img-u7543301174847723437-1.webp";
import imgBaobabSoleil from "./assets/36065c9a2d855f16-img-u7543301174847723437-4.webp";
import imgFemmeFoulardOr from "./assets/afa1ebc30fc02de8-img-u7543301174847723437-7.webp";
import imgMasqueAfricain from "./assets/723dc73cef3f0e8b-img-u7543301174847723437-3.webp";
import imgFaith from "./assets/2949b1f797783f11-img-u7543301174847723437-10.webp";
import imgMerciJesus from "./assets/95338bd59a6b7255-img-u7543301174847723437-2.webp";
import imgJesus from "./assets/10f20812df62cd13-img-u7543301174847723437-5.webp";
import imgRobePapillon from "./assets/62bcad495b936ae2-img-u7543302110909524487-10.webp";
import imgAfroFleurie from "./assets/dc3a5abf864640aa-img-u7543302110909524487-2.webp";
import imgMadaraUchiha from "./assets/e100d529b0118a9d-img-u7543302110909524487-4.webp";
import imgMadaraRouge from "./assets/b110dc7673189075-img-u7543302110909524487-8.webp";
import imgNarutoHokage from "./assets/7a74c123af1c1424-img-u7543302110909524487-6.webp";
import imgNarutoKurama from "./assets/a91d20f074a88842-img-u7543302110909524487-1.webp";
import imgItachi from "./assets/0a630d5469e90f75-img-u7543302110909524487-7.webp";
import imgGojo from "./assets/560aeaa0b170f8e9-img-u7543302110909524487-5.webp";
import imgWantedLuffyGear5 from "./assets/4319db3aacac9a3c-img-u7543302110909524487-3.webp";
import imgCroixX from "./assets/74c48e3fdf5f3a7b-img-u7543302110909524487-9.webp";
import imgAfroFleurieBlanc from "./assets/bc971e0dc01b33b6-img-u7543303326507015597-2.webp";
import imgFemmeForte from "./assets/549d048aa452989e-img-u7543303326507015597-1.webp";
import imgLiberte from "./assets/26c158a536e1c36c-img-u7543305794676480392-5.png";
import imgRoiMasque from "./assets/585a3b6792f6d337-img-u7543305794676480392-4.png";
import img3Singes from "./assets/61c2d74a244bb2e0-img-u7543305794676480392-7.png";
import imgVraiGrouilleur from "./assets/b165fec3ae97ecce-img-u7543305794676480392-8.png";
import imgCoeurCI from "./assets/0f91fb9678c14ed8-img-u7543305794676480392-3.png";
import imgGamePourGagner from "./assets/51b649798a44fc1c-img-u7543305794676480392-9.png";
import imgGoatPhoto from "./assets/3507b57f8c65bc95-img-u7543305794676480392-2.png";
import imgAssiniePhoto from "./assets/3865e63c0c5ba965-img-u7543305794676480392-1.png";
import imgAbidjanPhoto from "./assets/0b255e5e95f32cc5-img-u7543305794676480392-6.png";
import imgRelaxNormal from "./assets/2ff7bf0efad4394d-img-u7543306756262182430-1.png";
import imgLoveSigne from "./assets/7bc39965db83df76-img-u7543306756262182430-2.png";
import imgThePredator from "./assets/5597ca5bed848578-img-u7543306756262182430-3.png";
import imgPerfectRf from "./assets/8921a758d3d0f9a1-img-u7543306756262182430-4.png";
import imgRelaxNoir from "./assets/45ef61f266a7701c-image_7ed4b14d80da.webp";

/* ---------------- Données ---------------- */
const PRIX_CLASSIQUE = 8000;
const PRIX_OVERSIZE = 12000;
const priceFor = (coupe?: Coupe) => (coupe === "oversize" ? PRIX_OVERSIZE : PRIX_CLASSIQUE);
const LIVRAISON = 1500;
const WA_URL = "https://wa.me/2250705767546";
const DELAI = "Livraison en 24 à 48h à Abidjan et intérieur selon zone";

type Page = "accueil" | "boutique" | "produit" | "personnalisation" | "panier" | "favoris";
type Couleur = "blanc" | "noir" | "beige";
type Coupe = "classique" | "oversize";

const COULEURS: Couleur[] = ["blanc", "noir", "beige"];
const COULEUR_LABEL: Record<Couleur, string> = { blanc: "Blanc", noir: "Noir", beige: "Beige" };
const COULEUR_SWATCH: Record<Couleur, string> = { blanc: "#f6f6f6", noir: "#141414", beige: "#dcc9a8" };
const sizesFor = (coupe: Coupe) => (coupe === "oversize" ? ["XL", "XXL", "XXXL"] : ["S", "M", "L", "XL", "XXL"]);
const coupeLabel = (coupe: Coupe) => (coupe === "oversize" ? "Oversize — dès XL" : "Coupe classique");

interface Product { id: string; name: string; color: Couleur; coupe: Coupe; note: string; desc: string; variant: number; img?: string; imgNoir?: string; nouveau?: boolean; vague?: number; }
const PRODUCTS: Product[] = [
  /* --- Dernière vague (5) : 4 modèles NORMAUX / coupe classique (photos fournies) — 8 000 FCFA --- */
  { id: "relax-normal", name: "RELAX", color: "blanc", coupe: "classique", note: "Lettrage Relax script — en photo blanc et noir", desc: "Lettrage Relax en script, coupe classique normale : en photo sur t-shirt blanc et aussi porté en noir (lettrage blanc). Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 50, img: imgRelaxNormal, imgNoir: imgRelaxNoir, nouveau: true, vague: 5 },
  { id: "perfect-rf", name: "PERFECT RF", color: "blanc", coupe: "classique", note: "Lettrage Perfect RF noir sur blanc", desc: "Lettrage Perfect RF en noir sur t-shirt blanc, coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 51, img: imgPerfectRf, nouveau: true, vague: 5 },
  { id: "love-signe", name: "LOVE", color: "blanc", coupe: "classique", note: "Mains en langue des signes LOVE sur blanc", desc: "LOVE en langue des signes, mains imprimées sur t-shirt blanc, coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 52, img: imgLoveSigne, nouveau: true, vague: 5 },
  { id: "the-predator", name: "THE PREDATOR", color: "blanc", coupe: "classique", note: "Demi-tigre noir sur blanc", desc: "THE PREDATOR : demi-tigre en noir sur t-shirt blanc, coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 53, img: imgThePredator, nouveau: true, vague: 5 },
  /* --- Vague 4 : 9 modèles NORMAUX / coupe classique (photos fournies) — 8 000 FCFA --- */
  { id: "liberte", name: "LIBERTÉ", color: "blanc", coupe: "classique", note: "Deux poings, chaînes brisées sur blanc", desc: "Deux poings qui brisent les chaînes, imprimés sur t-shirt blanc en coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 40, img: imgLiberte, nouveau: true, vague: 4 },
  { id: "roi-masque", name: "ROI MASQUE", color: "noir", coupe: "classique", note: "Masque africain couronne, trait blanc sur noir", desc: "Masque africain couronné en trait blanc sur t-shirt noir, coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 41, img: imgRoiMasque, nouveau: true, vague: 4 },
  { id: "3-singes", name: "3 SINGES", color: "blanc", coupe: "classique", note: "Ne rien dire, entendre, voir — sur blanc", desc: "Les 3 singes : ne rien dire, ne rien entendre, ne rien voir, imprimés sur blanc en coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 42, img: img3Singes, nouveau: true, vague: 4 },
  { id: "vrai-grouilleur", name: "VRAI GROUILLEUR", color: "noir", coupe: "classique", note: "Lettrage blanc Vrai Grouilleur sur noir", desc: "Lettrage Vrai Grouilleur en blanc sur t-shirt noir, coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 43, img: imgVraiGrouilleur, nouveau: true, vague: 4 },
  { id: "coeur-cote-divoire", name: "CŒUR CÔTE D'IVOIRE", color: "noir", coupe: "classique", note: "Électrocardiogramme et carte de la Côte d'Ivoire sur noir", desc: "Le cœur qui bat pour la Côte d'Ivoire : électrocardiogramme et carte du pays sur t-shirt noir, coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 44, img: imgCoeurCI, nouveau: true, vague: 4 },
  { id: "game-pour-gagner", name: "GAMÉ POUR GAGNER", color: "blanc", coupe: "classique", note: "Gamé pour gagner — La Bonne Science, sur blanc", desc: "Gamé pour gagner, signé La Bonne Science, imprimé sur blanc en coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 45, img: imgGamePourGagner, nouveau: true, vague: 4 },
  { id: "goat", name: "GOAT", color: "blanc", coupe: "classique", note: "Lettrage GOAT et chèvre sur blanc", desc: "GOAT, pour les meilleurs : lettrage et chèvre imprimés sur blanc, coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 46, img: imgGoatPhoto, nouveau: true, vague: 4 },
  { id: "assinie", name: "ASSINIE", color: "blanc", coupe: "classique", note: "Assinie Côte d'Ivoire, palmiers rétro sur blanc", desc: "Assinie, Côte d'Ivoire : palmiers et esprit rétro bord de mer sur t-shirt blanc, coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 47, img: imgAssiniePhoto, nouveau: true, vague: 4 },
  { id: "abidjan", name: "ABIDJAN", color: "noir", coupe: "classique", note: "Skyline d'Abidjan en blanc sur noir", desc: "La skyline d'Abidjan en blanc sur t-shirt noir, le t-shirt de la ville en coupe classique normale. Tailles S, M, L, XL et XXL, disponible en Blanc, Noir et Beige, à 8 000 FCFA.", variant: 48, img: imgAbidjanPhoto, nouveau: true, vague: 4 },
  /* --- Vague 3 : 2 nouveaux modèles oversize femme (photos fournies) — 12 000 FCFA --- */
  { id: "afro-fleurie-blanc", name: "AFRO FLEURIE BLANC", color: "blanc", coupe: "oversize", note: "Profil femme afro, fleurs rouges et roses sur blanc porté", desc: "Modèle femme : profil afro aux fleurs rouges et roses, porté en coupe oversize sur t-shirt blanc. Tailles à partir de XL uniquement (XL, XXL, XXXL), disponible en Blanc, Noir et Beige.", variant: 30, img: imgAfroFleurieBlanc, nouveau: true, vague: 3 },
  { id: "femme-forte", name: "FEMME FORTE", color: "noir", coupe: "oversize", note: "Lettrage Femme Forte, couronne et fleurs roses sur noir porté", desc: "Modèle femme : lettrage Femme Forte avec couronne et fleurs roses, porté en coupe oversize sur t-shirt noir. Tailles à partir de XL uniquement (XL, XXL, XXXL), disponible en Blanc, Noir et Beige.", variant: 31, img: imgFemmeForte, nouveau: true, vague: 3 },
  /* --- Vague 2 : 10 nouveaux modèles oversize (photos fournies) — 12 000 FCFA --- */
  { id: "robe-papillon", name: "ROBE PAPILLON", color: "noir", coupe: "oversize", note: "Femme en robe violette et papillons sur noir", desc: "Modèle femme : silhouette en robe violette entourée de papillons, imprimée sur noir en coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 20, img: imgRobePapillon, nouveau: true, vague: 2 },
  { id: "afro-fleurie", name: "AFRO FLEURIE", color: "noir", coupe: "oversize", note: "Profil femme afro, fleurs rouges et or sur noir", desc: "Profil de femme afro aux fleurs rouges et dorées sur t-shirt noir, coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 21, img: imgAfroFleurie, nouveau: true, vague: 2 },
  { id: "madara-uchiha", name: "MADARA UCHIHA", color: "noir", coupe: "oversize", note: "Madara, cape rouge et lune", desc: "Madara Uchiha en cape rouge devant la lune, grand imprimé en coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 22, img: imgMadaraUchiha, nouveau: true, vague: 2 },
  { id: "madara-rouge", name: "MADARA ROUGE", color: "noir", coupe: "oversize", note: "Madara, lettrage rouge et Sharingan", desc: "Madara en lettrage rouge avec le Sharingan, imprimé affirmé en coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 23, img: imgMadaraRouge, nouveau: true, vague: 2 },
  { id: "naruto-hokage", name: "NARUTO HOKAGE", color: "noir", coupe: "oversize", note: "Naruto enfant, Kurama et Hokage — affiche", desc: "Naruto enfant, Kurama et le Hokage réunis en affiche, coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 24, img: imgNarutoHokage, nouveau: true, vague: 2 },
  { id: "naruto-kurama", name: "NARUTO KURAMA", color: "noir", coupe: "oversize", note: "Naruto, Rasengan et flammes de Kurama", desc: "Naruto et son Rasengan dans les flammes de Kurama, coupe oversize ample. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 25, img: imgNarutoKurama, nouveau: true, vague: 2 },
  { id: "itachi", name: "ITACHI", color: "noir", coupe: "oversize", note: "Itachi, lune rouge, corbeaux Akatsuki", desc: "Itachi devant la lune rouge, corbeaux et esprit Akatsuki, en coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 26, img: imgItachi, nouveau: true, vague: 2 },
  { id: "gojo", name: "GOJO", color: "noir", coupe: "oversize", note: "Gojo Satoru violet — Jujutsu Kaisen", desc: "Gojo Satoru en violet, univers Jujutsu Kaisen, imprimé sur coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 27, img: imgGojo, nouveau: true, vague: 2 },
  { id: "wanted-luffy-gear-5", name: "WANTED LUFFY GEAR 5", color: "noir", coupe: "oversize", note: "Wanted Monkey D. Luffy blanc sur noir", desc: "L'affiche Wanted de Monkey D. Luffy en Gear 5, blanc sur noir, coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 28, img: imgWantedLuffyGear5, nouveau: true, vague: 2 },
  { id: "croix-x", name: "CROIX X", color: "noir", coupe: "oversize", note: "Grande croix X, silhouette — duo blanc et noir", desc: "Grande croix X et silhouette en duo blanc et noir, coupe oversize affirmée. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 29, img: imgCroixX, nouveau: true, vague: 2 },
  /* --- Vague 1 : 10 modèles oversize (photos fournies) — 12 000 FCFA --- */
  { id: "wanted-luffy", name: "WANTED LUFFY", color: "noir", coupe: "oversize", note: "Affiche Wanted Monkey D. Luffy sur noir", desc: "L'affiche Wanted de Monkey D. Luffy en grand imprimé sur t-shirt noir, coupe oversize ample. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 10, img: imgWantedLuffy, nouveau: true },
  { id: "monster-trio", name: "MONSTER TRIO", color: "noir", coupe: "oversize", note: "Luffy, Zoro et Sanji — noir et blanc", desc: "Luffy, Zoro et Sanji réunis en noir et blanc sur coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 11, img: imgMonsterTrio, nouveau: true },
  { id: "luffy-shadow", name: "LUFFY SHADOW", color: "noir", coupe: "oversize", note: "Silhouette chapeau de paille, minimal noir", desc: "La silhouette au chapeau de paille en version minimale sur noir, coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 12, img: imgLuffyShadow, nouveau: true },
  { id: "elephant-savane", name: "ELEPHANT SAVANE", color: "blanc", coupe: "oversize", note: "Éléphant aux motifs africains sur blanc", desc: "Un éléphant aux motifs africains, soleil et acacia, imprimé sur blanc en coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 13, img: imgElephantSavane, nouveau: true },
  { id: "baobab-soleil", name: "BAOBAB SOLEIL", color: "noir", coupe: "oversize", note: "Baobab et soleil doré sur noir", desc: "Le baobab devant un soleil doré, imprimé sur noir en coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 14, img: imgBaobabSoleil, nouveau: true },
  { id: "femme-foulard-or", name: "FEMME FOULARD OR", color: "blanc", coupe: "oversize", note: "Profil femme, foulard doré sur blanc", desc: "Profil de femme au foulard doré sur t-shirt blanc, coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 15, img: imgFemmeFoulardOr, nouveau: true },
  { id: "masque-africain", name: "MASQUE AFRICAIN", color: "noir", coupe: "oversize", note: "Masque doré et symboles sur noir", desc: "Masque africain doré entouré de symboles, imprimé sur noir en coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 16, img: imgMasqueAfricain, nouveau: true },
  { id: "faith", name: "FAITH", color: "blanc", coupe: "oversize", note: "Croix Faith, blanc et noir", desc: "La croix Faith en blanc et noir, coupe oversize ample. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 17, img: imgFaith, nouveau: true },
  { id: "merci-jesus", name: "MERCI JESUS", color: "blanc", coupe: "oversize", note: "Merci Jesus Célébration, blanc et noir", desc: "Merci Jesus Célébration en blanc et noir, coupe oversize. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 18, img: imgMerciJesus, nouveau: true },
  { id: "jesus", name: "JESUS", color: "blanc", coupe: "oversize", note: "Grand lettrage Jesus, blanc et noir", desc: "Grand lettrage Jesus en blanc et noir, coupe oversize affirmée. Tailles à partir de XL, disponible en Blanc, Noir et Beige.", variant: 19, img: imgJesus, nouveau: true },
];
/* 35 modèles uniquement, tous avec photo réelle envoyée :
   13 Classiques à 8 000 FCFA (vagues 4 et 5) + 22 Oversize à 12 000 FCFA (vagues 1, 2 et 3).
   Aucun produit sans image n'existe dans la boutique. */

interface CartItem {
  key: string; name: string; color: Couleur; size: string; coupe?: Coupe; price: number; qty: number;
  customText?: string; placement?: string; recordId?: string;
}

const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/ /g, " ") + " FCFA";
const waLink = (text: string) => `${WA_URL}?text=${encodeURIComponent(text)}`;

/** Message d'aide quand couleur et/ou taille manquent avant WhatsApp. */
const missingMsg = (color: Couleur | null, size: string | null) =>
  !color && !size ? "Choisis d'abord ta couleur et ta taille"
  : !color ? "Choisis ta couleur"
  : "Choisis ta taille";
const PERSO_MSG = "Bonjour La Bonne Science, je veux personnaliser mon t-shirt";

/** Message de commande WhatsApp pour un seul t-shirt (fiche, carte, personnalisation). */
function singleOrderMsg(o: { name: string; coupe?: Coupe; color: Couleur; size: string; qty: number; customText?: string; placement?: string; styleMode?: string }) {
  const prix = priceFor(o.coupe);
  const lines = [
    "Bonjour LA BONNE SCIENCE, je confirme ma commande :",
    `• Produit : ${o.name}${o.coupe ? ` (${coupeLabel(o.coupe)})` : ""}`,
    `• Couleur : ${COULEUR_LABEL[o.color]}`,
    `• Taille : ${o.size}`,
    `• Quantité : ${o.qty}`,
  ];
  if (o.customText) lines.push(`• Texte personnalisé : « ${o.customText} »`);
  if (o.placement) lines.push(`• Emplacement : ${o.placement}`);
  if (o.styleMode) lines.push(`• Style des lettres : ${o.styleMode}`);
  lines.push(
    `• Prix unitaire : ${fmt(prix)}`,
    `• Sous-total : ${fmt(prix * o.qty)}`,
    `• Livraison : ${fmt(LIVRAISON)}`,
    `• Total : ${fmt(prix * o.qty + LIVRAISON)}`,
    `• ${DELAI}`,
    "Merci de me confirmer la commande ici sur WhatsApp.",
  );
  return lines.join("\n");
}

/* ---------------- API records ---------------- */
async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || "Service indisponible");
  return json.data;
}
const newKey = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

/* ---------------- Reveal lent au scroll ---------------- */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${vis ? "is-visible" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/* ---------------- Visuel t-shirt ---------------- */
const FILL: Record<Couleur, string> = { noir: "#141414", blanc: "#f6f6f6", beige: "#dcc9a8" };
const INK: Record<Couleur, string> = { noir: "#ffffff", blanc: "#111111", beige: "#2a2118" };

function Tshirt({ color, text, sub, variant = 0, placement = "centre", styleMode = "gras", small = false, oversize = false }: {
  color: Couleur; text: string; sub?: string; variant?: number; placement?: string; styleMode?: string; small?: boolean; oversize?: boolean;
}) {
  const ink = INK[color];
  const pos = placement === "poitrine" ? "top-[30%] items-start text-left pl-[16%]"
    : placement === "bas" ? "top-[62%] items-center text-center"
    : "top-[38%] items-center text-center";
  const fontCls = styleMode === "fin" ? "font-light tracking-[0.35em]"
    : styleMode === "contour" ? "font-extrabold tracking-wide"
    : "font-bold tracking-[0.12em]";
  const sizeCls = small ? "text-[clamp(0.8rem,3.4vw,1.15rem)]" : "text-[clamp(1.1rem,4.5vw,1.9rem)]";
  const body = oversize
    ? "M132 48 L70 70 L22 168 L96 196 L96 356 L304 356 L304 196 L378 168 L330 70 L268 48 C250 80 150 80 132 48 Z"
    : "M142 52 L88 74 L44 152 L108 180 L108 348 L292 348 L292 180 L356 152 L312 74 L258 52 C242 82 158 82 142 52 Z";
  const collar = oversize ? "M132 48 C150 80 250 80 268 48 C252 94 148 94 132 48 Z" : "M142 52 C158 82 242 82 258 52 C244 96 156 96 142 52 Z";
  const sideX = oversize ? [96, 304] : [108, 292];
  return (
    <div className="relative w-full aspect-square overflow-hidden" style={{ background: "linear-gradient(160deg,#fbfbfb,#ededed)" }}>
      <span className="absolute top-3 left-3 text-[10px] tracking-[0.3em] text-neutral-400 font-medium">LA BONNE SCIENCE</span>
      <span className="absolute bottom-3 right-3 text-[10px] tracking-[0.3em] text-neutral-400 font-medium">ABIDJAN</span>
      <svg viewBox="0 0 400 400" className="slow-img absolute inset-0 w-full h-full" aria-hidden="true">
        <path d={body} fill={FILL[color]}
          stroke={color === "blanc" ? "#c9c9c9" : color === "beige" ? "#bfa87f" : "#2c2c2c"} strokeWidth="2" />
        <path d={collar} fill={color === "noir" ? "#000" : color === "beige" ? "#c9b28a" : "#e6e6e6"} />
        <path d={`M${sideX[0]} 190 L${sideX[0]} 348 M${sideX[1]} 190 L${sideX[1]} 348`}
          stroke={color === "noir" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)"} strokeWidth="2" />
        <path d={`M${sideX[0] + 10} 330 L${sideX[1] - 10} 330`}
          stroke={color === "noir" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)"} strokeWidth="2" strokeDasharray="5 5" />
        {variant % 3 === 1 && <circle cx="200" cy="205" r="58" fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1.5" />}
        {variant % 3 === 2 && <rect x="128" y="150" width="144" height="104" fill="none" stroke={ink} strokeOpacity="0.3" strokeWidth="1.5" />}
      </svg>
      <div className={`absolute left-0 right-0 ${pos} flex flex-col px-6 pointer-events-none`}>
        <span className={`${fontCls} ${sizeCls} leading-tight [overflow-wrap:anywhere]`}
          style={{ color: styleMode === "contour" ? "transparent" : ink, WebkitTextStroke: styleMode === "contour" ? `1.5px ${ink}` : undefined }}>
          {text || "TON TEXTE"}
        </span>
        {sub && <span className="mt-1 text-[10px] sm:text-[11px] tracking-[0.4em] font-light" style={{ color: ink, opacity: 0.65 }}>{sub}</span>}
      </div>
    </div>
  );
}

/* ---------------- Choix couleur / taille réutilisables ---------------- */
function ColorPicker({ value, onChange, warn = false }: { value: Couleur | null; onChange: (c: Couleur) => void; warn?: boolean }) {
  return (
    <div>
      <div className={`flex flex-wrap gap-2 ${warn && !value ? "outline outline-2 outline-red-500 outline-offset-4" : ""}`} role="group" aria-label="Couleur du t-shirt">
        {COULEURS.map((c) => (
          <button key={c} onClick={() => onChange(c)} aria-pressed={value === c}
            className={`slow min-h-12 flex items-center gap-2.5 px-4 border text-[13px] ${value === c ? "border-neutral-900 bg-neutral-900 text-white font-medium" : "border-neutral-300 text-neutral-700 hover:border-neutral-900 bg-white"}`}>
            <span className="w-5 h-5 border border-neutral-400/80 shrink-0" style={{ background: COULEUR_SWATCH[c] }} />
            {COULEUR_LABEL[c]}
            {value === c && <Check size={14} />}
          </button>
        ))}
      </div>
      {warn && !value && <p className="mt-2 text-[13px] text-red-600 font-medium">Choisis d'abord une couleur : Blanc, Noir ou Beige.</p>}
    </div>
  );
}

function SizePicker({ coupe, value, onChange, warn = false }: { coupe: Coupe; value: string | null; onChange: (s: string) => void; warn?: boolean }) {
  return (
    <div>
      <div className={`flex flex-wrap gap-2 ${warn && !value ? "outline outline-2 outline-red-500 outline-offset-4" : ""}`} role="group" aria-label="Taille du t-shirt">
        {sizesFor(coupe).map((s) => (
          <button key={s} onClick={() => onChange(s)} aria-pressed={value === s}
            className={`slow min-w-14 min-h-12 px-4 text-[13px] border tabular ${value === s ? "bg-neutral-900 text-white border-neutral-900 font-medium" : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900"}`}>{s}</button>
        ))}
      </div>
      {coupe === "oversize" && <p className="mt-2 text-[12.5px] text-neutral-500 font-light">Modèle oversize : tailles à partir de XL uniquement.</p>}
      {warn && !value && <p className="mt-2 text-[13px] text-red-600 font-medium">Choisis d'abord ta taille{coupe === "oversize" ? " (XL, XXL ou XXXL)" : ""}.</p>}
    </div>
  );
}

/** Parcours en 3 étapes, visible partout où on commande. */
function Steps({ dark = false }: { dark?: boolean }) {
  const steps = [
    { n: "01", icon: <MousePointerClick size={18} />, t: "Choisis ton modèle" },
    { n: "02", icon: <Shirt size={18} />, t: "Couleur + taille" },
    { n: "03", icon: <MessageCircle size={18} />, t: "Confirme sur WhatsApp" },
  ];
  return (
    <ol className="grid grid-cols-3 gap-2 sm:gap-3" aria-label="Commander en 3 étapes">
      {steps.map((s) => (
        <li key={s.n} className={`flex flex-col sm:flex-row items-center gap-2 sm:gap-4 border px-3 py-4 sm:px-5 text-center sm:text-left ${dark ? "border-white/25 text-white" : "border-neutral-200 bg-white"}`}>
          <span className={`font-display text-[24px] leading-none shrink-0 ${dark ? "text-neutral-400" : "text-neutral-900"}`}>{s.n}</span>
          <span className="min-w-0">
            <span className={`hidden sm:flex ${dark ? "text-neutral-500" : "text-neutral-400"} mb-1`}>{s.icon}</span>
            <span className="block text-[12px] sm:text-[13.5px] font-medium leading-tight tracking-[0.02em]">{s.t}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ---------------- Fil d'Ariane + bouton Retour (ne jamais se perdre) ---------------- */
function Breadcrumb({ items }: { items: { label: string; onClick?: () => void }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12px] sm:text-[12.5px]">
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <span key={it.label + i} className="inline-flex items-center gap-1.5 min-w-0">
            {i > 0 && <ChevronRight size={13} className="text-neutral-300 shrink-0" aria-hidden="true" />}
            {last || !it.onClick ? (
              <span aria-current="page" className="font-semibold text-neutral-900 [overflow-wrap:anywhere]">{it.label}</span>
            ) : (
              <button onClick={it.onClick} className="slow min-h-9 px-1 text-neutral-500 underline underline-offset-4 decoration-neutral-300 hover:text-black hover:decoration-black whitespace-nowrap">
                {it.label}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
}

function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className="slow inline-flex items-center gap-2 border border-neutral-900 bg-white px-5 min-h-[48px] text-[11.5px] tracking-[0.18em] uppercase font-medium hover:bg-neutral-900 hover:text-white">
      <ArrowLeft size={15} /> {label}
    </button>
  );
}

/* ---------------- Carte produit ----------------
   Toute la carte (image + nom + prix) ouvre la fiche produit.
   Le cœur favori stoppe la propagation : il n'ouvre pas la fiche. */
function ProductCard({ p, fav, onFav, onOpen, displayColor }: {
  p: Product; fav: boolean; onFav: () => void;
  onAdd?: (color: Couleur, size: string) => void; onOpen: () => void; displayColor?: Couleur;
}) {
  return (
    <article onClick={onOpen} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); } }}
      aria-label={`Ouvrir le t-shirt ${p.name}`}
      className="group bg-white border border-neutral-200 card-lift hover:border-neutral-400 flex flex-col cursor-pointer">
      <div className="relative overflow-hidden">
        {p.img ? (
          <img src={p.img} alt={`T-shirt ${p.name}`} loading="lazy" className="slow-img w-full aspect-square object-cover block" />
        ) : (
          <Tshirt color={displayColor ?? p.color} text={p.name} sub={p.id === "logo" ? "LA BONNE SCIENCE" : "LBS — ABIDJAN"} variant={p.variant} small oversize={p.coupe === "oversize"} />
        )}
        {p.nouveau && (
          <span className="absolute top-3 left-3 text-[9.5px] tracking-[0.24em] px-2 py-1 uppercase font-semibold bg-white text-black border border-neutral-900">
            Nouveau
          </span>
        )}
        <button onClick={(e) => { e.stopPropagation(); onFav(); }} aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
          className={`slow absolute top-3 right-3 w-11 h-11 flex items-center justify-center border ${fav ? "bg-neutral-900 text-white border-neutral-900" : "bg-white/90 text-neutral-700 border-neutral-300 hover:border-neutral-900"}`}>
          <Heart size={18} fill={fav ? "currentColor" : "none"} />
        </button>
        <span className={`absolute bottom-3 left-3 text-[9.5px] tracking-[0.24em] px-2 py-1 uppercase font-medium ${p.coupe === "oversize" ? "bg-neutral-900/90 text-white" : "bg-white/85 border border-neutral-300 text-neutral-600"}`}>
          {coupeLabel(p.coupe)}
        </span>
      </div>
      <div className="p-5 flex flex-col gap-2.5 grow">
        <div className="min-w-0">
          <h3 className="font-medium tracking-[0.05em] text-[15px] [overflow-wrap:anywhere] group-hover:underline underline-offset-4">T-shirt {p.name}</h3>
          <p className="text-[12.5px] text-neutral-500 font-light mt-1 leading-relaxed">{p.note}</p>
          <p className="font-semibold tabular whitespace-nowrap text-[15px] mt-2.5">{fmt(priceFor(p.coupe))}</p>
        </div>
        <div className="mt-auto flex items-center gap-2 pt-3.5 border-t border-neutral-100" aria-label="Couleurs disponibles : Blanc, Noir, Beige">
          {COULEURS.map((c) => (
            <span key={c} title={COULEUR_LABEL[c]} className="w-[18px] h-[18px] border border-neutral-400/80 shrink-0" style={{ background: COULEUR_SWATCH[c] }} />
          ))}
          <span className="text-[10.5px] tracking-[0.18em] uppercase text-neutral-500 font-light ml-1">Blanc · Noir · Beige</span>
        </div>
      </div>
    </article>
  );
}

/* Miniature panier : photo du modèle si elle existe */
function CartThumb({ item }: { item: CartItem }) {
  const prod = PRODUCTS.find((p) => `T-shirt ${p.name}` === item.name && (!item.coupe || p.coupe === item.coupe))
    ?? PRODUCTS.find((p) => `T-shirt ${p.name}` === item.name);
  if (prod?.img) return <img src={prod.img} alt={`T-shirt ${prod.name}`} className="w-full aspect-square object-cover block" />;
  return <Tshirt color={item.color} text={(item.customText ?? item.name.replace("T-shirt ", "")).toUpperCase()} placement={item.placement ?? "centre"} small oversize={item.coupe === "oversize"} />;
}

/* ---------------- Guide des tailles ---------------- */
function SizeGuide({ coupe }: { coupe: Coupe }) {
  const [open, setOpen] = useState(false);
  const rows = coupe === "oversize"
    ? [["XL", "62 cm", "74 cm"], ["XXL", "66 cm", "77 cm"], ["XXXL", "70 cm", "80 cm"]]
    : [["S", "48 cm", "68 cm"], ["M", "52 cm", "71 cm"], ["L", "56 cm", "74 cm"], ["XL", "60 cm", "76 cm"], ["XXL", "64 cm", "78 cm"]];
  return (
    <div className="border border-neutral-200 bg-white">
      <button onClick={() => setOpen(!open)} aria-expanded={open}
        className="slow w-full min-h-14 flex items-center gap-3 px-5 text-left text-sm font-medium tracking-[0.04em] hover:bg-neutral-50">
        <Ruler size={17} className="text-neutral-500" /> Guide des tailles — {coupeLabel(coupe).toLowerCase()}
        <ChevronRight size={16} className={`ml-auto slow ${open ? "rotate-90" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 fade-soft">
          <table className="w-full text-[13.5px] font-light">
            <thead>
              <tr className="text-left text-[10.5px] tracking-[0.2em] uppercase text-neutral-500 border-b border-neutral-200">
                <th className="py-2.5 font-medium">Taille</th><th className="py-2.5 font-medium">Largeur poitrine</th><th className="py-2.5 font-medium">Longueur</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-b border-neutral-100">
                  <td className="py-2.5 font-medium tabular">{r[0]}</td><td className="py-2.5 tabular">{r[1]}</td><td className="py-2.5 tabular">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[13px] text-neutral-500 font-light leading-relaxed">
            {coupe === "oversize"
              ? "Coupe oversize : elle taille large et ample, c'est voulu. Les tailles commencent à XL."
              : "Coupe classique : prends ta taille habituelle. Entre deux tailles, prends la plus grande."}
            {" "}Un doute ? Demande-nous sur WhatsApp, on te conseille.
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- Fiche produit ---------------- */
function ProductPage({ p, fav, onFav, onAdd, onBack, onHome, onBoutique, onCategory, similar, favs, onToggleFav, onOpenSimilar, onAddSimilar }: {
  p: Product; fav: boolean; onFav: () => void;
  onAdd: (color: Couleur, size: string, qty: number) => void; onBack: () => void;
  onHome: () => void; onBoutique: () => void; onCategory: (c: Coupe) => void;
  similar: Product[]; favs: string[]; onToggleFav: (id: string) => void;
  onOpenSimilar: (p: Product) => void;
  onAddSimilar: (p: Product, color: Couleur, size: string) => void;
}) {
  const [color, setColor] = useState<Couleur | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [warn, setWarn] = useState(false);
  const [added, setAdded] = useState(false);
  const [shake, setShake] = useState(false);
  const ready = !!color && !!size;
  const check = () => {
    if (!ready) { setWarn(true); setShake(true); setTimeout(() => setShake(false), 550); return false; }
    setWarn(false); return true;
  };
  const total = priceFor(p.coupe) * qty + LIVRAISON;
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 ${shake ? "shake-soft" : ""}`}>
      <Breadcrumb items={[
        { label: "Accueil", onClick: onHome },
        { label: "Boutique", onClick: onBoutique },
        { label: p.coupe === "classique" ? "Classiques" : "Oversize", onClick: () => onCategory(p.coupe) },
        { label: p.name },
      ]} />
      <div className="mt-3">
        <BackButton label={p.coupe === "classique" ? "Retour aux Classiques" : "Retour aux Oversize"} onClick={onBack} />
      </div>
      <div className="mt-5 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <div className="relative border border-neutral-200 bg-[#f7f7f7] p-4 sm:p-6">
            <div className="breathe overflow-hidden">
              {p.img ? (
                <img src={color === "noir" && p.imgNoir ? p.imgNoir : p.img}
                  alt={color === "noir" && p.imgNoir ? `T-shirt ${p.name} noir porté` : `T-shirt ${p.name}`}
                  className="slow-img w-full aspect-square object-cover block" />
              ) : (
                <Tshirt color={color ?? p.color} text={p.name} sub={p.id === "logo" ? "LA BONNE SCIENCE" : "LBS — ABIDJAN"} variant={p.variant} oversize={p.coupe === "oversize"} />
              )}
            </div>
            {p.nouveau && (
              <span className="absolute top-7 right-7 text-[9.5px] tracking-[0.24em] px-2.5 py-1.5 uppercase font-semibold bg-white text-black border border-neutral-900">
                Nouveau
              </span>
            )}
            <span className={`absolute top-7 left-7 text-[9.5px] tracking-[0.24em] px-2.5 py-1.5 uppercase font-medium ${p.coupe === "oversize" ? "bg-neutral-900/90 text-white" : "bg-white/85 border border-neutral-300 text-neutral-600"}`}>
              {coupeLabel(p.coupe)}
            </span>
          </div>
          <div className="mt-3 flex gap-2" role="group" aria-label="Aperçu dans les 3 couleurs">
            {COULEURS.map((c) => (
              <button key={c} onClick={() => { setColor(c); setWarn(false); }} aria-label={`Voir en ${COULEUR_LABEL[c]}`}
                className={`slow flex-1 border p-1.5 bg-white ${color === c ? "border-neutral-900" : "border-neutral-200 hover:border-neutral-500"}`}>
                {c === "noir" && p.imgNoir ? (
                  <img src={p.imgNoir} alt={`T-shirt ${p.name} en noir`} className="block w-full aspect-square object-cover" />
                ) : c === p.color && p.img ? (
                  <img src={p.img} alt={`T-shirt ${p.name} en ${COULEUR_LABEL[c].toLowerCase()}`} className="block w-full aspect-square object-cover" />
                ) : p.img ? (
                  <span className="block aspect-square border border-neutral-300" style={{ background: COULEUR_SWATCH[c] }} aria-hidden="true" />
                ) : (
                  <Tshirt color={c} text={p.name} variant={p.variant} small oversize={p.coupe === "oversize"} />
                )}
                <span className="block text-center text-[11px] tracking-[0.16em] uppercase py-2 font-medium">{COULEUR_LABEL[c]}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="font-display font-medium text-[clamp(2.6rem,5.5vw,4rem)] leading-[1.02] [overflow-wrap:anywhere]">T-shirt {p.name}</h1>
          <p className="mt-4 text-[26px] font-semibold tabular">{fmt(priceFor(p.coupe))} <span className="text-[13px] font-light text-neutral-500 tracking-[0.04em]">+ livraison {fmt(LIVRAISON)}</span></p>
          <p className="mt-5 text-neutral-600 font-light leading-[1.9]">{p.desc}</p>

          <div className="mt-8"><Steps /></div>

          <div className="mt-10 space-y-8">
            <div>
              <p className="text-[10.5px] tracking-[0.34em] uppercase text-neutral-500 mb-3.5">1 — Couleur {color ? <span className="text-neutral-900 font-medium">: {COULEUR_LABEL[color]}</span> : <span className="normal-case tracking-normal">— à choisir</span>}</p>
              <ColorPicker value={color} onChange={(c) => { setColor(c); setWarn(false); }} warn={warn} />
            </div>
            <div>
              <p className="text-[10.5px] tracking-[0.34em] uppercase text-neutral-500 mb-3.5">2 — Taille {size ? <span className="text-neutral-900 font-medium">: {size}</span> : <span className="normal-case tracking-normal">— choisis ta taille</span>}</p>
              <SizePicker coupe={p.coupe} value={size} onChange={(s) => { setSize(s); setWarn(false); }} warn={warn} />
            </div>
            <div>
              <p className="text-[10.5px] tracking-[0.34em] uppercase text-neutral-500 mb-3.5">Quantité</p>
              <div className="flex items-center border border-neutral-300 w-max bg-white">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Diminuer la quantité" className="slow w-12 h-12 flex items-center justify-center hover:bg-neutral-100"><Minus size={16} /></button>
                <span className="w-12 text-center font-medium text-lg tabular">{qty}</span>
                <button onClick={() => setQty(Math.min(20, qty + 1))} aria-label="Augmenter la quantité" className="slow w-12 h-12 flex items-center justify-center hover:bg-neutral-100"><Plus size={16} /></button>
              </div>
            </div>
          </div>

          {/* Récap clair avant WhatsApp */}
          <div className="mt-10 border border-neutral-900 p-6 sm:p-7 bg-white">
            <p className="text-[10.5px] tracking-[0.34em] uppercase text-neutral-500">Ton récap</p>
            <dl className="mt-4 text-sm font-light">
              <div className="flex justify-between gap-3 py-2.5 border-b border-neutral-100"><dt className="text-neutral-500">Produit</dt><dd className="text-right [overflow-wrap:anywhere]">T-shirt {p.name} — {coupeLabel(p.coupe)}</dd></div>
              <div className="flex justify-between gap-3 py-2.5 border-b border-neutral-100"><dt className="text-neutral-500">Couleur</dt><dd className={color ? "" : "text-red-600 font-medium"}>{color ? COULEUR_LABEL[color] : "À choisir"}</dd></div>
              <div className="flex justify-between gap-3 py-2.5 border-b border-neutral-100"><dt className="text-neutral-500">Taille</dt><dd className={size ? "" : "text-red-600 font-medium"}>{size ?? "À choisir"}</dd></div>
              <div className="flex justify-between gap-3 py-2.5 border-b border-neutral-100"><dt className="text-neutral-500">Quantité</dt><dd className="tabular">{qty} × {fmt(priceFor(p.coupe))}</dd></div>
              <div className="flex justify-between gap-3 py-2.5 border-b border-neutral-100"><dt className="text-neutral-500">Livraison (24 à 48h)</dt><dd className="tabular">{fmt(LIVRAISON)}</dd></div>
              <div className="flex justify-between items-baseline gap-3 pt-4"><dt className="text-[11px] tracking-[0.3em] uppercase text-neutral-500">Total</dt><dd className="font-display text-[30px] font-semibold tabular leading-none">{fmt(total)}</dd></div>
            </dl>
          </div>

          <button onClick={() => { if (!check()) return; window.open(waLink(singleOrderMsg({ name: `T-shirt ${p.name}`, coupe: p.coupe, color: color!, size: size!, qty })), "_blank"); }}
            aria-disabled={!ready}
            className={`slow mt-5 w-full min-h-16 flex items-center justify-center gap-3 text-[13.5px] tracking-[0.1em] uppercase font-semibold px-4 text-center ${ready ? "bg-[#1faa55] text-white hover:bg-[#178a44]" : "bg-neutral-200 text-neutral-400 cursor-not-allowed"}`}>
            <MessageCircle size={21} /> 3 — Confirmer ma commande sur WhatsApp
          </button>
          {!ready ? (
            <p className={`mt-3 text-center text-[13.5px] font-medium ${warn ? "text-red-600" : "text-neutral-500"}`}>{missingMsg(color, size)}</p>
          ) : (
            <p className="mt-3 text-center text-[13px] text-neutral-500 font-light">Parfait, couleur et taille choisies — commande simple sur WhatsApp, on te confirme tout là-bas.</p>
          )}
          <div className="mt-4 flex gap-2">
            <button onClick={() => { if (!check()) return; onAdd(color!, size!, qty); setAdded(true); setTimeout(() => setAdded(false), 2200); }}
              aria-disabled={!ready}
              className={`slow flex-1 min-h-[52px] flex items-center justify-center gap-2 text-[12.5px] tracking-[0.12em] uppercase font-medium px-3 ${added ? "bg-neutral-500 text-white" : ready ? "bg-neutral-900 text-white hover:bg-neutral-700" : "bg-neutral-200 text-neutral-400 cursor-not-allowed"}`}>
              {added ? <><Check size={16} /> Ajouté au panier</> : <><ShoppingBag size={16} /> Ajouter au panier</>}
            </button>
            <button onClick={onFav} aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
              className={`slow min-w-[52px] min-h-[52px] px-3 flex items-center justify-center gap-2 border text-[12.5px] ${fav ? "bg-neutral-900 text-white border-neutral-900" : "border-neutral-300 text-neutral-700 hover:border-neutral-900 bg-white"}`}>
              <Heart size={18} fill={fav ? "currentColor" : "none"} /> <span className="hidden sm:inline">{fav ? "Favori" : "Favori"}</span>
            </button>
          </div>

          <div className="mt-10 space-y-3">
            <SizeGuide coupe={p.coupe} />
            <div className="border border-neutral-200 bg-white p-5 flex gap-4">
              <span className="w-11 h-11 shrink-0 border border-neutral-300 flex items-center justify-center text-neutral-700"><Truck size={19} /></span>
              <p className="text-sm font-light text-neutral-600 leading-relaxed"><span className="font-medium text-neutral-900">{DELAI}.</span> Livraison {fmt(LIVRAISON)} à Abidjan, confirmée avec toi sur WhatsApp.</p>
            </div>
            <div className="border border-neutral-200 bg-white p-5 flex gap-4">
              <span className="w-11 h-11 shrink-0 border border-neutral-300 flex items-center justify-center text-neutral-700"><RotateCcw size={19} /></span>
              <p className="text-sm font-light text-neutral-600 leading-relaxed"><span className="font-medium text-neutral-900">Échange simple :</span> mauvaise taille ou couleur ? Écris-nous sur WhatsApp sous 48h après réception, on échange le t-shirt non porté.</p>
            </div>
            <div className="border border-neutral-200 bg-white p-5 flex gap-4">
              <span className="w-11 h-11 shrink-0 border border-neutral-300 flex items-center justify-center text-neutral-700"><ShieldCheck size={19} /></span>
              <p className="text-sm font-light text-neutral-600 leading-relaxed"><span className="font-medium text-neutral-900">Sans compte, sans formulaire long :</span> tu choisis, tu confirmes sur WhatsApp, on s'occupe du reste.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Produits similaires */}
      <div className="mt-20 sm:mt-24">
        <div className="flex items-center gap-5">
          <h2 className="font-display font-medium text-[clamp(1.9rem,4vw,2.6rem)] leading-tight whitespace-nowrap">Tu aimeras aussi</h2>
          <span className="h-px bg-neutral-200 grow" aria-hidden="true" />
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {similar.map((s, i) => (
            <Reveal key={s.id} delay={i * 140}>
              <ProductCard p={s} fav={favs.includes(s.id)} onFav={() => onToggleFav(s.id)}
                onAdd={(c, sz) => onAddSimilar(s, c, sz)} onOpen={() => onOpenSimilar(s)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Slider hero slowmotion ----------------
   Plusieurs modèles réels en fondu très lent (5,5 s par slide).
   Pause au survol / au toucher, flèches + indicateurs cliquables,
   clic sur la slide = fiche du modèle affiché. */
const HERO_SLIDES: { id: string; img?: string; label?: string }[] = [
  { id: "afro-fleurie-blanc" },
  { id: "madara-uchiha" },
  { id: "abidjan" },
  { id: "femme-forte" },
  { id: "baobab-soleil" },
  { id: "relax-normal", img: imgRelaxNoir, label: "RELAX — Noir" },
];
function HeroSlider({ onOpen }: { onOpen: (p: Product) => void }) {
  const slides = HERO_SLIDES
    .map((s) => ({ ...s, product: PRODUCTS.find((p) => p.id === s.id) }))
    .filter((s): s is typeof s & { product: Product } => !!s.product?.img);
  const [index, setIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const paused = hoverPaused || manualPaused;
  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [paused, slides.length, index]);
  const current = slides[index] ?? slides[0];
  const goTo = (i: number) => setIndex(((i % slides.length) + slides.length) % slides.length);
  return (
    <div className="order-1 lg:order-2 relative overflow-hidden min-h-[56svh] sm:min-h-[64svh] lg:min-h-full cursor-pointer"
      onClick={() => onOpen(current.product)}
      onMouseEnter={() => setHoverPaused(true)} onMouseLeave={() => setHoverPaused(false)}
      onTouchStart={() => setHoverPaused(true)} onTouchEnd={() => setHoverPaused(false)}
      aria-roledescription="carrousel" aria-label="Modèles de la boutique en défilement">
      {slides.map((s, i) => (
        <img key={s.id + (s.label ?? "")} src={s.img ?? s.product.img} alt={`T-shirt ${s.label ?? s.product.name}`}
          aria-hidden={i !== index}
          className={`hero-slow slide-fade absolute inset-0 w-full h-full object-cover object-[center_18%] ${i === index ? "opacity-100" : "opacity-0 pointer-events-none"}`} />
      ))}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to right, rgba(8,8,8,0.35), transparent 38%), linear-gradient(to top, rgba(8,8,8,0.55), transparent 45%)" }} />

      {/* Pause / lecture */}
      <button onClick={(e) => { e.stopPropagation(); setManualPaused(!manualPaused); }}
        aria-label={manualPaused ? "Reprendre le défilement des modèles" : "Mettre le défilement en pause"}
        className="slow absolute top-4 left-4 z-10 w-11 h-11 flex items-center justify-center bg-black/45 text-white border border-white/30 hover:bg-black/70">
        {manualPaused ? <Play size={17} /> : <Pause size={17} />}
      </button>

      {/* Indicateurs cliquables */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5" role="group" aria-label="Choisir un modèle du slider">
        {slides.map((s, i) => (
          <button key={s.id + (s.label ?? "")} onClick={(e) => { e.stopPropagation(); goTo(i); }}
            aria-label={`Voir le modèle ${s.label ?? s.product.name}`} aria-current={i === index}
            className="slow h-11 flex items-center px-0.5">
            <span className={`relative block h-[3px] overflow-hidden transition-all duration-1000 ${i === index ? "w-10 bg-white/35" : "w-5 bg-white/40 hover:bg-white/80"}`}>
              {i === index && (
                <span key={index} className="slide-progress absolute inset-0 bg-white"
                  style={{ animationPlayState: paused ? "paused" : "running" }} />
              )}
            </span>
          </button>
        ))}
      </div>

      {/* Flèches discrètes */}
      <button onClick={(e) => { e.stopPropagation(); goTo(index - 1); }} aria-label="Modèle précédent"
        className="slow absolute left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-black/35 text-white border border-white/25 hover:bg-black/65">
        <ChevronLeft size={20} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); goTo(index + 1); }} aria-label="Modèle suivant"
        className="slow absolute right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-black/35 text-white border border-white/25 hover:bg-black/65">
        <ChevronRight size={20} />
      </button>

      {/* Nom + prix du modèle affiché, clic = fiche */}
      <button onClick={(e) => { e.stopPropagation(); onOpen(current.product); }}
        aria-label={`Ouvrir le t-shirt ${current.label ?? current.product.name}`}
        className="slow absolute bottom-4 left-4 right-4 sm:right-auto z-10 bg-white text-black px-5 py-4 text-left hover:bg-neutral-200">
        <span className="block text-[10px] tracking-[0.3em] uppercase text-neutral-500">
          {coupeLabel(current.product.coupe)} · {index + 1} / {slides.length}
        </span>
        <span key={current.id + (current.label ?? "")} className="fade-soft mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-[15px] leading-snug">
          {current.label ?? current.product.name} — {fmt(priceFor(current.product.coupe))} <ArrowRight size={15} className="shrink-0" />
        </span>
      </button>
    </div>
  );
}

/* ---------------- App ---------------- */
export default function App() {
  const [page, setPage] = useState<Page>("accueil");
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState<Product>(PRODUCTS[0]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favs, setFavs] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const cartRef = useRef<CartItem[]>([]);
  cartRef.current = cart;
  const favRecords = useRef<Record<string, string>>({});

  const [filterCoupe, setFilterCoupe] = useState<"tous" | Coupe>("tous");
  const [sort, setSort] = useState("pertinence");
  const [search, setSearch] = useState("");

  const go = (p: Page) => { setPage(p); setMenu(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const openProduct = (p: Product) => { setSelected(p); setPage("produit"); setMenu(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const showToast = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2600); };

  /* header qui se resserre lentement au scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* charger panier + favoris sauvegardés */
  useEffect(() => {
    (async () => {
      try {
        const data = await api("records.list", { collection: "panier" });
        const recs = data?.records ?? [];
        if (recs.length && cartRef.current.length === 0) {
          /* on ne garde que les vrais modèles avec photo (les anciens produits sans image disparaissent) */
          setCart(recs
            .map((r: any) => ({ ...r.value, price: r.value.coupe ? priceFor(r.value.coupe) : r.value.price, recordId: r.id }))
            .filter((i: CartItem) => !!i.customText || PRODUCTS.some((p) => `T-shirt ${p.name}` === i.name)));
        }
      } catch { /* API indisponible en aperçu : panier de session */ }
      try {
        const data = await api("records.list", { collection: "favoris" });
        const recs = data?.records ?? [];
        recs.forEach((r: any) => { if (r.value?.productId) favRecords.current[r.value.productId] = r.id; });
        const validFavs = recs.map((r: any) => r.value?.productId)
          .filter((id: string) => PRODUCTS.some((p) => p.id === id));
        if (validFavs.length) setFavs(validFavs);
      } catch { /* idem */ }
    })();
  }, []);

  const persistCartItem = async (item: CartItem) => {
    try {
      if (item.recordId) {
        const { recordId, ...value } = item;
        await api("records.replace", { collection: "panier", id: recordId, value });
      } else {
        const { recordId, ...value } = item;
        const rec = await api("records.create", { collection: "panier", value, idempotency_key: item.key + "-" + newKey() });
        if (rec?.id) setCart((c) => c.map((i) => (i.key === item.key ? { ...i, recordId: rec.id } : i)));
      }
    } catch { /* session uniquement si API indisponible */ }
  };

  const addToCart = (item: Omit<CartItem, "key"> & { key?: string }) => {
    const key = item.key ?? `${item.name}-${item.color}-${item.size}-${item.coupe ?? ""}-${item.customText ?? ""}`;
    const existing = cartRef.current.find((i) => i.key === key);
    if (existing) {
      const updated = { ...existing, qty: existing.qty + item.qty };
      setCart((c) => c.map((i) => (i.key === key ? updated : i)));
      persistCartItem(updated);
    } else {
      const created: CartItem = { ...item, key };
      setCart((c) => [...c, created]);
      persistCartItem(created);
    }
  };

  const setQty = (key: string, qty: number) => {
    if (qty < 1) return removeItem(key);
    const it = cartRef.current.find((i) => i.key === key);
    setCart((c) => c.map((i) => (i.key === key ? { ...i, qty } : i)));
    if (it) persistCartItem({ ...it, qty });
  };
  const removeItem = (key: string) => {
    const it = cartRef.current.find((i) => i.key === key);
    setCart((c) => c.filter((i) => i.key !== key));
    if (it?.recordId) api("records.delete", { collection: "panier", id: it.recordId }).catch(() => {});
    showToast("Article retiré du panier");
  };

  const toggleFav = (id: string) => {
    if (favs.includes(id)) {
      setFavs(favs.filter((f) => f !== id));
      const rid = favRecords.current[id];
      if (rid) { api("records.delete", { collection: "favoris", id: rid }).catch(() => {}); delete favRecords.current[id]; }
      showToast("Retiré des favoris");
    } else {
      setFavs([...favs, id]);
      showToast("Ajouté aux favoris");
      api("records.create", { collection: "favoris", value: { productId: id }, idempotency_key: "fav-" + id + "-" + newKey() })
        .then((rec) => { if (rec?.id) favRecords.current[id] = rec.id; }).catch(() => {});
    }
  };

  const cartCount = cart.reduce((a, i) => a + i.qty, 0);
  const subtotal = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const total = subtotal + (cart.length ? LIVRAISON : 0);

  const filtered = PRODUCTS
    .filter((p) => (filterCoupe === "tous" || p.coupe === filterCoupe) && p.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) =>
      sort === "nom" ? a.name.localeCompare(b.name)
      : sort === "oversize" ? (a.coupe === b.coupe ? 0 : a.coupe === "oversize" ? -1 : 1)
      : sort === "classique" ? (a.coupe === b.coupe ? 0 : a.coupe === "classique" ? -1 : 1)
      : 0);

  const cartLines = cart.map((i) =>
    `• ${i.name}${i.coupe ? ` (${coupeLabel(i.coupe)})` : ""} — Couleur : ${COULEUR_LABEL[i.color]} — Taille : ${i.size} — Quantité : ${i.qty} — ${fmt(i.price)} l'unité = ${fmt(i.price * i.qty)}${i.customText ? ` — texte : « ${i.customText} »` : ""}${i.placement ? ` — emplacement : ${i.placement}` : ""}`);
  const cartOrderMsg = [
    "Bonjour LA BONNE SCIENCE, je confirme ma commande :",
    ...cartLines,
    `• Sous-total : ${fmt(subtotal)}`,
    `• Livraison : ${fmt(LIVRAISON)}`,
    `• Total : ${fmt(total)}`,
    `• ${DELAI}`,
    "Merci de me confirmer la commande ici sur WhatsApp.",
  ].join("\n");

  const goCategory = (c: Coupe) => { setFilterCoupe(c); setSearch(""); go("boutique"); };
  const goBoutique = () => { setFilterCoupe("tous"); setSearch(""); go("boutique"); };
  /* Navigation principale : toutes les pages, page active soulignée, aucun lien mort */
  const NAV: { id: string; label: string; active: boolean; action: () => void }[] = [
    { id: "accueil", label: "Accueil", active: page === "accueil", action: () => go("accueil") },
    { id: "boutique", label: "Boutique", active: page === "boutique" && filterCoupe === "tous", action: goBoutique },
    { id: "classiques", label: "Classiques", active: (page === "boutique" && filterCoupe === "classique") || (page === "produit" && selected.coupe === "classique"), action: () => goCategory("classique") },
    { id: "oversize", label: "Oversize", active: (page === "boutique" && filterCoupe === "oversize") || (page === "produit" && selected.coupe === "oversize"), action: () => goCategory("oversize") },
    { id: "favoris", label: "Favoris", active: page === "favoris", action: () => go("favoris") },
    { id: "personnalisation", label: "Mon Design", active: page === "personnalisation", action: () => go("personnalisation") },
  ];

  const addProduct = (p: Product, color: Couleur, size: string, qty = 1) => {
    addToCart({ name: `T-shirt ${p.name}`, color, size, coupe: p.coupe, price: priceFor(p.coupe), qty });
    showToast(`${p.name} ${COULEUR_LABEL[color]} (${size}) ajouté au panier`);
  };

  const similar = [...PRODUCTS.filter((p) => p.id !== selected.id && p.coupe === selected.coupe),
    ...PRODUCTS.filter((p) => p.id !== selected.id && p.coupe !== selected.coupe)].slice(0, 4);

  const card = (p: Product) => (
    <ProductCard key={p.id} p={p} fav={favs.includes(p.id)}
      onFav={() => toggleFav(p.id)} onAdd={(c, s) => addProduct(p, c, s)}
      onOpen={() => openProduct(p)} />
  );

  const MARQUEE = ["Blanc · Noir · Beige", "Oversize dès XL", "Oversize 12 000 FCFA", "Classique 8 000 FCFA", "Livraison 24 à 48h", "Commande sur WhatsApp"];
  const nbClassiques = PRODUCTS.filter((p) => p.coupe === "classique").length;
  const nbOversize = PRODUCTS.filter((p) => p.coupe === "oversize").length;

  return (
    <div data-safe-area-inset-root="true" className="min-h-screen bg-white text-neutral-900 overflow-x-clip"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>

      {/* ---------- HEADER ---------- */}
      <header data-safe-area-sticky-top="true"
        className={`site-header sticky z-40 bg-[#0b0b0b] text-white border-b border-white/10 ${scrolled ? "is-scrolled" : ""}`}
        style={{ top: "var(--safe-area-inset-top)" }}>
        <div className={`header-inner max-w-7xl mx-auto px-4 sm:px-6 flex xl:grid xl:grid-cols-[auto_1fr_auto] items-center gap-3 h-16 ${scrolled ? "xl:h-14" : "xl:h-[76px]"}`}>
          <button onClick={() => go("accueil")} className="flex items-center gap-3 min-w-0 text-left justify-self-start" aria-label="LA BONNE SCIENCE — Accueil">
            <span className="bg-white w-10 h-10 shrink-0 flex items-center justify-center overflow-hidden">
              <img src={logoA} alt="Logo LA BONNE SCIENCE" className="w-full h-full object-contain" />
            </span>
            <span className="leading-none max-[480px]:hidden">
              <span className="block font-semibold tracking-[0.22em] text-[13px] sm:text-sm whitespace-nowrap">LA BONNE SCIENCE</span>
              <span className="block text-[9.5px] tracking-[0.4em] text-neutral-500 mt-1.5">STREETWEAR — ABIDJAN</span>
            </span>
          </button>
          <nav className="hidden xl:flex items-center justify-center gap-0.5 justify-self-center" aria-label="Navigation principale">
            {NAV.map((n) => (
              <button key={n.id} onClick={n.action} aria-current={n.active ? "page" : undefined}
                className={n.id === "personnalisation"
                  ? "slow ml-2 px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase whitespace-nowrap bg-[#ff6b00] text-white font-semibold hover:bg-[#e55d00]"
                  : `slow px-3 py-2.5 text-[11px] tracking-[0.16em] uppercase whitespace-nowrap border-b-2 ${n.active ? "border-white text-white font-semibold" : "border-transparent text-neutral-500 hover:text-white"}`}>
                {n.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 ml-auto xl:ml-0 justify-self-end">
            <button onClick={() => go("personnalisation")} aria-current={page === "personnalisation" ? "page" : undefined}
              className="slow xl:hidden mr-1 min-h-11 px-3.5 flex items-center gap-1.5 bg-[#ff6b00] text-white text-[11px] tracking-[0.14em] uppercase font-semibold hover:bg-[#e55d00]">
              <Sparkles size={15} /> Mon Design
            </button>
            <button onClick={() => go("favoris")} aria-label="Favoris" className="slow relative w-11 h-11 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10">
              <Heart size={19} />
              {favs.length > 0 && <span className="absolute top-0.5 right-0.5 bg-white text-black text-[10px] font-semibold min-w-4 h-4 px-0.5 flex items-center justify-center tabular">{favs.length}</span>}
            </button>
            <button onClick={() => go("panier")} aria-label="Panier" className="slow relative w-11 h-11 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10">
              <ShoppingBag size={19} />
              {cartCount > 0 && <span className="absolute top-0.5 right-0.5 bg-white text-black text-[10px] font-semibold min-w-4 h-4 px-0.5 flex items-center justify-center tabular">{cartCount}</span>}
            </button>
            <button onClick={() => setMenu(!menu)} aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menu} className="slow xl:hidden w-11 h-11 flex items-center justify-center text-neutral-200 hover:bg-white/10">
              {menu ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <div className={`xl:hidden overflow-hidden slow ${menu ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0"}`}>
          <nav className="px-4 pb-4 flex flex-col border-t border-white/10" aria-label="Menu mobile">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => { setMenu(false); n.action(); }} aria-current={n.active ? "page" : undefined}
                className={n.id === "personnalisation"
                  ? "slow text-left px-3 min-h-[52px] text-[13px] tracking-[0.2em] uppercase border-b border-white/10 flex items-center justify-between bg-[#ff6b00] text-white font-semibold"
                  : `slow text-left px-3 min-h-[52px] text-[13px] tracking-[0.2em] uppercase border-b border-white/10 flex items-center justify-between ${n.active ? "text-white bg-white/10 font-semibold border-l-2 border-l-white" : "text-neutral-400"}`}>
                {n.label}
                {n.id === "favoris" && favs.length > 0 && <span className="bg-white text-black text-[11px] font-semibold px-2 py-0.5 tabular">{favs.length}</span>}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main key={page === "produit" ? `produit-${selected.id}` : page} className="fade-soft">
        {/* ================= ACCUEIL ================= */}
        {page === "accueil" && (
          <>
            <section className="relative bg-[#0b0b0b] text-white overflow-hidden">
              <div className="grid lg:grid-cols-[1.05fr_0.95fr] lg:min-h-[calc(100svh-76px)]">
                <div className="order-2 lg:order-1 flex flex-col justify-center px-4 sm:px-10 xl:px-16 py-12 sm:py-16 lg:py-20">
                  <p className="fade-soft text-[11px] tracking-[0.45em] text-neutral-400 uppercase flex items-center gap-4">
                    <span className="inline-block w-10 h-px bg-neutral-500" aria-hidden="true" />
                    T-shirts imprimés à Abidjan
                  </p>
                  <h1 className="fade-soft-2 mt-7 font-display font-medium leading-[1.02] text-[clamp(3.2rem,8vw,6rem)]">
                    Ton style.<br />Ton <em className="italic">t-shirt</em>.
                  </h1>
                  <p className="fade-soft-3 mt-6 text-neutral-100 font-light text-base sm:text-lg leading-[1.8] max-w-lg">
                    Oversize {fmt(PRIX_OVERSIZE)} · Normal {fmt(PRIX_CLASSIQUE)} · Personnalisation possible · Livraison 24 à 48h
                  </p>
                  <p className="fade-soft-3 mt-3 text-neutral-400 font-light text-[15px] leading-[1.8] max-w-md">
                    Blanc, Noir ou Beige. Choisis ton modèle, ta couleur et ta taille, puis confirme sur WhatsApp.
                  </p>
                  <div className="fade-soft-3 mt-7 inline-flex items-center gap-3 border border-white/25 px-4 min-h-11 max-w-full">
                    <Shirt size={15} className="text-neutral-300 shrink-0" />
                    <span className="text-[11px] tracking-[0.24em] uppercase text-neutral-200 leading-relaxed">Classique S à XXL · Oversize dès XL</span>
                  </div>
                  <div className="fade-soft-3 mt-8 flex flex-wrap gap-3">
                    <button onClick={goBoutique}
                      className="slow bg-white text-black px-7 min-h-[52px] flex items-center gap-2.5 text-[12.5px] tracking-[0.18em] uppercase font-medium hover:bg-neutral-300">
                      Voir la boutique <ArrowRight size={16} />
                    </button>
                    <a href={waLink(PERSO_MSG)} target="_blank" rel="noopener"
                      className="slow bg-[#1faa55] text-white px-7 min-h-[52px] flex items-center gap-2.5 text-[12.5px] tracking-[0.14em] uppercase font-semibold hover:bg-[#178a44]">
                      <MessageCircle size={16} /> Je veux personnaliser mon t-shirt
                    </a>
                  </div>
                  <div className="fade-soft-3 mt-11 pt-6 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-3 text-[12.5px] text-neutral-400 font-light">
                    <span className="flex items-center gap-2"><MessageCircle size={15} /> Commande simple sur WhatsApp</span>
                    <span className="flex items-center gap-2"><Ruler size={15} /> Classique S à XXL · Oversize dès XL</span>
                  </div>
                </div>
                <HeroSlider onOpen={openProduct} />
              </div>
            </section>

            {/* Bandeau lent */}
            <div className="bg-white border-b border-neutral-200 py-4 px-4" aria-hidden="true">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
                {MARQUEE.map((w, i) => (
                  <span key={w} className="word-fade inline-flex items-center gap-6 text-[11px] tracking-[0.34em] uppercase text-neutral-500 font-light" style={{ animationDelay: `${i * 1.4}s` }}>
                    {w}{i < MARQUEE.length - 1 && <span className="text-neutral-300">✦</span>}
                  </span>
                ))}
              </div>
            </div>

            {/* Catégories : Classiques / Oversize */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20" aria-label="Catégories de t-shirts">
              <Reveal>
                <div className="flex items-center gap-5">
                  <h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3rem)] leading-tight whitespace-nowrap">Choisis ta catégorie</h2>
                  <span className="h-px bg-neutral-200 grow" aria-hidden="true" />
                </div>
              </Reveal>
              <div className="mt-8 grid sm:grid-cols-2 gap-5 sm:gap-6">
                <Reveal>
                  <button onClick={() => goCategory("classique")}
                    className="slow group w-full h-full text-left bg-white border-2 border-neutral-900 p-7 sm:p-9 hover:bg-neutral-100">
                    <span className="flex items-start justify-between gap-4">
                      <span className="text-[10.5px] tracking-[0.34em] uppercase text-neutral-500">Coupe normale · S à XXL</span>
                      <span className="text-[11px] tracking-[0.14em] uppercase border border-neutral-300 px-2.5 py-1 tabular whitespace-nowrap">{nbClassiques} modèles</span>
                    </span>
                    <span className="mt-5 block font-display font-medium text-[clamp(2.2rem,5vw,3.2rem)] leading-[1.02]">Les Classiques</span>
                    <span className="mt-3 block text-neutral-500 font-light leading-relaxed">RELAX, LIBERTÉ, ABIDJAN, GOAT… la coupe normale de tous les jours, en Blanc, Noir et Beige.</span>
                    <span className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                      <span className="font-display text-[30px] font-semibold tabular leading-none">{fmt(PRIX_CLASSIQUE)}</span>
                      <span className="flex items-center gap-1.5" aria-hidden="true">
                        {COULEURS.map((c) => (
                          <span key={c} className="w-[18px] h-[18px] border border-neutral-400/80" style={{ background: COULEUR_SWATCH[c] }} />
                        ))}
                      </span>
                    </span>
                    <span className="slow mt-7 inline-flex items-center gap-2.5 bg-neutral-900 text-white px-6 min-h-[52px] text-[12px] tracking-[0.14em] uppercase font-medium group-hover:bg-neutral-700">
                      Voir tous les Classiques — 8 000 FCFA <ArrowRight size={15} />
                    </span>
                  </button>
                </Reveal>
                <Reveal delay={160}>
                  <button onClick={() => goCategory("oversize")}
                    className="slow group w-full h-full text-left bg-[#111111] text-white border-2 border-[#111111] p-7 sm:p-9 hover:bg-neutral-800">
                    <span className="flex items-start justify-between gap-4">
                      <span className="text-[10.5px] tracking-[0.34em] uppercase text-neutral-400">Coupe ample · dès XL</span>
                      <span className="text-[11px] tracking-[0.14em] uppercase border border-white/30 px-2.5 py-1 tabular whitespace-nowrap">{nbOversize} modèles</span>
                    </span>
                    <span className="mt-5 block font-display font-medium text-[clamp(2.2rem,5vw,3.2rem)] leading-[1.02]">Les Oversize</span>
                    <span className="mt-3 block text-neutral-400 font-light leading-relaxed">MADARA, AFRO FLEURIE, FEMME FORTE, BAOBAB… la coupe street ample, tailles XL, XXL et XXXL, en Blanc, Noir et Beige.</span>
                    <span className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                      <span className="font-display text-[30px] font-semibold tabular leading-none">{fmt(PRIX_OVERSIZE)}</span>
                      <span className="flex items-center gap-1.5" aria-hidden="true">
                        {COULEURS.map((c) => (
                          <span key={c} className="w-[18px] h-[18px] border border-white/40" style={{ background: COULEUR_SWATCH[c] }} />
                        ))}
                      </span>
                    </span>
                    <span className="slow mt-7 inline-flex items-center gap-2.5 bg-white text-black px-6 min-h-[52px] text-[12px] tracking-[0.14em] uppercase font-medium group-hover:bg-neutral-300">
                      Voir tous les Oversize — 12 000 FCFA <ArrowRight size={15} />
                    </span>
                  </button>
                </Reveal>
              </div>
            </section>

            {/* Parcours simple */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24">
              <Reveal>
                <div className="flex items-center gap-5">
                  <h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3rem)] leading-tight whitespace-nowrap">Commander, c'est simple</h2>
                  <span className="h-px bg-neutral-200 grow" aria-hidden="true" />
                </div>
                <p className="text-neutral-500 font-light mt-4 max-w-xl leading-relaxed">Commande simple sur WhatsApp — on te confirme tout là-bas. {DELAI}.</p>
                <div className="mt-8"><Steps /></div>
              </Reveal>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div className="max-w-xl">
                    <h2 className="font-display font-medium text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[1.05]">Dernière vague — {fmt(PRIX_CLASSIQUE)}</h2>
                    <p className="text-neutral-500 font-light mt-4 leading-relaxed">RELAX, PERFECT RF, LOVE et THE PREDATOR : 4 t-shirts normaux en coupe classique, tailles S à XXL, en Blanc, Noir et Beige, à {fmt(PRIX_CLASSIQUE)} pièce. Touche un t-shirt pour sa fiche complète.</p>
                  </div>
                  <button onClick={() => goCategory("classique")} className="slow flex items-center gap-2.5 text-[11.5px] tracking-[0.22em] uppercase border border-neutral-900 px-6 min-h-[52px] hover:bg-neutral-900 hover:text-white">
                    Voir tous les Classiques — 8 000 FCFA <ArrowRight size={15} />
                  </button>
                </div>
              </Reveal>
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {PRODUCTS.filter((p) => p.vague === 5).map((p, i) => (
                  <Reveal key={p.id} delay={(i % 4) * 140}>{card(p)}</Reveal>
                ))}
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div className="max-w-xl">
                    <h2 className="font-display font-medium text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[1.05]">Nouveautés coupe classique — {fmt(PRIX_CLASSIQUE)}</h2>
                    <p className="text-neutral-500 font-light mt-4 leading-relaxed">9 modèles normaux arrivent : LIBERTÉ, ROI MASQUE, 3 SINGES, VRAI GROUILLEUR, CŒUR CÔTE D'IVOIRE, GAMÉ POUR GAGNER, GOAT, ASSINIE et ABIDJAN — coupe classique, tailles S à XXL, en Blanc, Noir et Beige, à {fmt(PRIX_CLASSIQUE)} pièce. Touche un t-shirt pour sa fiche complète.</p>
                  </div>
                  <button onClick={() => goCategory("classique")} className="slow flex items-center gap-2.5 text-[11.5px] tracking-[0.22em] uppercase border border-neutral-900 px-6 min-h-[52px] hover:bg-neutral-900 hover:text-white">
                    Voir tous les Classiques — 8 000 FCFA <ArrowRight size={15} />
                  </button>
                </div>
              </Reveal>
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                {PRODUCTS.filter((p) => p.vague === 4).map((p, i) => (
                  <Reveal key={p.id} delay={(i % 4) * 140}>{card(p)}</Reveal>
                ))}
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div className="max-w-xl">
                    <h2 className="font-display font-medium text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[1.05]">Nouveautés oversize femme</h2>
                    <p className="text-neutral-500 font-light mt-4 leading-relaxed">AFRO FLEURIE BLANC et FEMME FORTE arrivent en premier, suivis des 10 modèles de la vague 2 — tous oversize dès XL, en Blanc, Noir et Beige, à {fmt(PRIX_OVERSIZE)} pièce. Touche un t-shirt pour sa fiche complète.</p>
                  </div>
                  <button onClick={() => goCategory("oversize")} className="slow flex items-center gap-2.5 text-[11.5px] tracking-[0.22em] uppercase border border-neutral-900 px-6 min-h-[52px] hover:bg-neutral-900 hover:text-white">
                    Voir tous les Oversize — 12 000 FCFA <ArrowRight size={15} />
                  </button>
                </div>
              </Reveal>
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                {PRODUCTS.filter((p) => p.vague === 3 || p.vague === 2).map((p, i) => (
                  <Reveal key={p.id} delay={(i % 4) * 140}>{card(p)}</Reveal>
                ))}
              </div>
            </section>

            <section className="bg-[#111111] text-white border-y border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
                <Reveal>
                  <p className="text-[11px] tracking-[0.45em] uppercase text-neutral-500 flex items-center gap-4">
                    <span className="inline-block w-10 h-px bg-neutral-600" aria-hidden="true" />
                    Sur mesure
                  </p>
                  <h2 className="mt-6 font-display font-medium text-[clamp(2.3rem,5vw,3.8rem)] leading-[1.05]">Ton idée devient<br />un <em className="italic">t-shirt</em>.</h2>
                  <p className="mt-5 text-neutral-400 font-light leading-[1.85] max-w-md">
                    Un prénom, un slogan, un délire entre amis… Tu nous l'envoies sur WhatsApp, on imprime à Abidjan et on te livre en 24 à 48h.
                  </p>
                  <ol className="mt-10 space-y-0 max-w-md">
                    {[
                      ["01", "Écris-nous sur WhatsApp", "Un seul bouton, message déjà prêt."],
                      ["02", "Envoie ton idée", "Ton texte, ton logo ou ta photo, comme tu veux."],
                      ["03", "On te confirme tout", "Le prix et le délai, directement sur WhatsApp. " + DELAI + "."],
                    ].map(([n, t, d]) => (
                      <li key={n} className="flex gap-6 border-t border-white/10 py-5">
                        <span className="font-display text-[26px] leading-none text-neutral-500 shrink-0">{n}</span>
                        <span><span className="block font-medium tracking-[0.02em]">{t}</span><span className="block text-neutral-400 font-light text-sm mt-1.5 leading-relaxed">{d}</span></span>
                      </li>
                    ))}
                  </ol>
                  <a href={waLink(PERSO_MSG)} target="_blank" rel="noopener"
                    className="slow mt-9 bg-white text-black px-7 min-h-[52px] inline-flex items-center gap-2.5 text-[12.5px] tracking-[0.18em] uppercase font-medium hover:bg-neutral-300">
                    <MessageCircle size={16} /> Je veux personnaliser mon t-shirt
                  </a>
                </Reveal>
                <Reveal delay={200}>
                  <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-lg mx-auto">
                    <div className="breathe"><Tshirt color="blanc" text="TON NOM" sub="PERSONNALISÉ" variant={1} small /></div>
                    <div className="mt-10"><Tshirt color="beige" text="TON STYLE" sub="OVERSIZE DÈS XL" variant={2} small oversize /></div>
                  </div>
                </Reveal>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
              <div className="grid sm:grid-cols-3 gap-5">
                {[
                  { icon: <Truck size={20} />, t: "Livraison en 24 à 48h", d: `${DELAI}. Livraison ${fmt(LIVRAISON)} à Abidjan, confirmée avec toi sur WhatsApp.` },
                  { icon: <MessageCircle size={20} />, t: "Commande simple sur WhatsApp", d: "Pas de compte, pas de long formulaire : tu choisis modèle, couleur et taille, on te confirme tout sur WhatsApp au +225 07 05 76 75 46." },
                  { icon: <RotateCcw size={20} />, t: "Échange simple", d: "Mauvaise taille ou couleur ? Écris-nous sur WhatsApp sous 48h après réception, on échange le t-shirt non porté." },
                ].map((c, i) => (
                  <Reveal key={c.t} delay={i * 160}>
                    <div className="slow border border-neutral-200 bg-white p-7 h-full hover:border-neutral-900">
                      <span className="w-11 h-11 border border-neutral-300 flex items-center justify-center text-neutral-800">{c.icon}</span>
                      <h3 className="mt-5 font-medium tracking-[0.02em]">{c.t}</h3>
                      <p className="mt-2.5 text-sm text-neutral-500 font-light leading-[1.8]">{c.d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ================= BOUTIQUE ================= */}
        {page === "boutique" && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <Breadcrumb items={filterCoupe === "tous"
              ? [{ label: "Accueil", onClick: () => go("accueil") }, { label: "Boutique" }]
              : [
                  { label: "Accueil", onClick: () => go("accueil") },
                  { label: "Boutique", onClick: goBoutique },
                  { label: filterCoupe === "classique" ? "Classiques" : "Oversize" },
                ]} />
            <div className="mt-3">
              <BackButton label="Retour à l'accueil" onClick={() => go("accueil")} />
            </div>
            <h1 className="mt-8 font-display font-medium text-[clamp(2.6rem,6vw,4rem)] leading-[1.02]">
              {filterCoupe === "classique" ? "Les Classiques" : filterCoupe === "oversize" ? "Les Oversize" : "Boutique"}
            </h1>
            <p className="text-neutral-500 font-light mt-4 max-w-2xl leading-relaxed">
              {filterCoupe === "classique"
                ? <>Uniquement les t-shirts normaux en coupe classique : {nbClassiques} modèles à {fmt(PRIX_CLASSIQUE)}, tailles S à XXL, en Blanc, Noir et Beige. {DELAI}.</>
                : filterCoupe === "oversize"
                ? <>Uniquement les t-shirts oversize : {nbOversize} modèles à {fmt(PRIX_OVERSIZE)}, tailles dès XL (XL, XXL, XXXL), en Blanc, Noir et Beige. {DELAI}.</>
                : <>La dernière vague d'abord — RELAX, PERFECT RF, LOVE et THE PREDATOR — puis LIBERTÉ, ROI MASQUE, 3 SINGES, VRAI GROUILLEUR, CŒUR CÔTE D'IVOIRE, GAMÉ POUR GAGNER, GOAT, ASSINIE et ABIDJAN, tous normaux à {fmt(PRIX_CLASSIQUE)}, et tous les oversize à {fmt(PRIX_OVERSIZE)}, en Blanc, Noir et Beige. {DELAI}.</>}
            </p>
            <div className="mt-9"><Steps /></div>

            <div className="mt-10 space-y-4">
              <div className="flex flex-col md:flex-row gap-3 md:items-center">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par coupe">
                  {([["tous", `Tous (${PRODUCTS.length})`], ["classique", `Classiques — 8 000 FCFA (${nbClassiques})`], ["oversize", `Oversize — 12 000 FCFA (${nbOversize})`]] as const).map(([v, l]) => (
                    <button key={v} onClick={() => setFilterCoupe(v)}
                      className={`slow min-h-[48px] px-5 text-[11.5px] tracking-[0.18em] uppercase border ${filterCoupe === v ? "bg-neutral-900 text-white border-neutral-900" : "border-neutral-300 text-neutral-600 hover:border-neutral-900 bg-white"}`}>{l}</button>
                  ))}
                </div>
                <label className="flex items-center gap-2.5 border border-neutral-300 px-4 min-h-[48px] w-full md:w-72 md:ml-auto slow focus-within:border-neutral-900 bg-white">
                  <Search size={16} className="text-neutral-400 shrink-0" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Chercher un modèle…"
                    className="w-full font-light text-sm placeholder:text-neutral-400 border-0" style={{ boxShadow: "none" }} />
                </label>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <p className="text-[12.5px] text-neutral-500 font-light">Chaque modèle existe en <span className="text-neutral-900 font-normal">Blanc, Noir et Beige</span> — touche un t-shirt pour choisir couleur et taille.</p>
                <label className="sm:ml-auto flex items-center gap-3 text-sm text-neutral-600 font-light shrink-0">
                  Trier :
                  <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier les modèles"
                    className="slow min-h-[48px] border border-neutral-300 px-3 bg-white text-sm">
                    <option value="pertinence">Nos préférés d'abord</option>
                    <option value="nom">Nom de A à Z</option>
                    <option value="oversize">Oversize d'abord</option>
                    <option value="classique">Classique d'abord</option>
                  </select>
                </label>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-14 border border-neutral-200 p-10 text-center bg-white">
                <p className="text-neutral-500 font-light">Aucun modèle ne correspond à ta recherche.</p>
                <button onClick={() => { setSearch(""); setFilterCoupe("tous"); }}
                  className="slow mt-6 border border-neutral-900 px-6 min-h-[48px] inline-flex items-center text-[11.5px] tracking-[0.2em] uppercase hover:bg-neutral-900 hover:text-white">
                  Tout afficher
                </button>
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                {filtered.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 4) * 140}>{card(p)}</Reveal>
                ))}
                <Reveal delay={200}>
                  <button onClick={() => go("personnalisation")}
                    className="slow group w-full h-full min-h-[340px] bg-[#111111] text-white p-8 flex flex-col items-start justify-between text-left hover:bg-neutral-800">
                    <Sparkles size={26} className="text-neutral-500" />
                    <span>
                      <span className="block font-display font-medium text-[30px] leading-[1.1]">Et si c'était<br />ton texte ?</span>
                      <span className="block mt-4 text-neutral-400 font-light text-sm leading-relaxed">Crée ton t-shirt personnalisé en Blanc, Noir ou Beige, aperçu en direct.</span>
                      <span className="mt-6 inline-flex items-center gap-2 text-[11.5px] tracking-[0.22em] uppercase border border-white/40 px-5 min-h-11 group-hover:bg-white group-hover:text-black slow">
                        Personnaliser <ArrowRight size={14} />
                      </span>
                    </span>
                  </button>
                </Reveal>
              </div>
            )}
          </section>
        )}

        {/* ================= FICHE PRODUIT ================= */}
        {page === "produit" && (
          <ProductPage key={selected.id} p={selected} fav={favs.includes(selected.id)}
            onFav={() => toggleFav(selected.id)}
            onAdd={(c, s, q) => addProduct(selected, c, s, q)}
            onBack={() => goCategory(selected.coupe)}
            onHome={() => go("accueil")} onBoutique={goBoutique} onCategory={goCategory}
            similar={similar} favs={favs} onToggleFav={toggleFav}
            onOpenSimilar={openProduct}
            onAddSimilar={(prod, c, s) => addProduct(prod, c, s)} />
        )}

        {/* ================= PERSONNALISATION ================= */}
        {page === "personnalisation" && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <Breadcrumb items={[{ label: "Accueil", onClick: () => go("accueil") }, { label: "Mon Design" }]} />
            <div className="mt-3"><BackButton label="Retour à l'accueil" onClick={() => go("accueil")} /></div>
            <h1 className="mt-8 font-display font-medium text-[clamp(2.6rem,6vw,4rem)] leading-[1.02]">Personnalisation</h1>
            <p className="text-neutral-600 font-light mt-5 text-[15px] sm:text-lg leading-[1.85] max-w-2xl">
              Tu peux personnaliser ton t-shirt avec ton texte, ton logo ou ta photo. Écris-nous sur WhatsApp, envoie ton idée, on te confirme le prix et le délai.
            </p>

            <div className="mt-12 grid sm:grid-cols-3 gap-4">
              {[
                ["01", "Écris-nous sur WhatsApp", "Un seul bouton, message déjà prêt."],
                ["02", "Envoie ton idée", "Ton texte, ton logo ou ta photo, comme tu veux."],
                ["03", "On te confirme tout", "Le prix et le délai, directement sur WhatsApp. " + DELAI + "."],
              ].map(([n, t, d]) => (
                <div key={n} className="border border-neutral-200 bg-white p-7">
                  <span className="font-display text-[30px] leading-none text-neutral-900">{n}</span>
                  <h2 className="mt-4 font-medium tracking-[0.02em]">{t}</h2>
                  <p className="mt-2 text-sm text-neutral-500 font-light leading-relaxed">{d}</p>
                </div>
              ))}
            </div>

            <a href={waLink(PERSO_MSG)} target="_blank" rel="noopener"
              className="slow mt-12 w-full sm:w-auto inline-flex min-h-[68px] bg-[#1faa55] text-white px-9 items-center justify-center gap-3 text-[14px] sm:text-[15px] tracking-[0.08em] uppercase font-semibold hover:bg-[#178a44] text-center">
              <MessageCircle size={22} /> Je veux personnaliser mon t-shirt
            </a>
            <p className="mt-4 text-[13px] text-neutral-500 font-light leading-relaxed">
              Oversize à {fmt(PRIX_OVERSIZE)}, coupe classique à {fmt(PRIX_CLASSIQUE)}, en Blanc, Noir et Beige — classique S à XXL, oversize dès XL. {DELAI}.
            </p>

            <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 max-w-lg">
              <Tshirt color="noir" text="TON TEXTE" sub="PERSONNALISÉ" variant={1} small />
              <Tshirt color="blanc" text="TON LOGO" sub="OU TA PHOTO" variant={2} small />
            </div>
          </section>
        )}

        {/* ================= PANIER ================= */}
        {page === "panier" && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <Breadcrumb items={[{ label: "Accueil", onClick: () => go("accueil") }, { label: "Boutique", onClick: goBoutique }, { label: "Panier" }]} />
            <div className="mt-3"><BackButton label="Retour à la boutique" onClick={goBoutique} /></div>
            <h1 className="mt-8 font-display font-medium text-[clamp(2.6rem,6vw,4rem)] leading-[1.02]">Panier</h1>
            <p className="text-neutral-500 font-light mt-4 leading-relaxed">Vérifie ton récap, puis confirme tout sur WhatsApp. {DELAI}.</p>
            {cart.length === 0 ? (
              <div className="mt-12 border border-neutral-200 bg-white p-10 text-center">
                <ShoppingBag size={34} className="mx-auto text-neutral-300" />
                <p className="mt-4 text-neutral-500 font-light">Ton panier est vide pour le moment.</p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button onClick={goBoutique} className="slow bg-neutral-900 text-white px-6 min-h-[52px] inline-flex items-center gap-2 text-[12.5px] tracking-[0.18em] uppercase hover:bg-neutral-700">
                    Découvrir la boutique <ArrowRight size={15} />
                  </button>
                  <button onClick={() => go("personnalisation")} className="slow border border-neutral-900 px-6 min-h-[52px] inline-flex items-center gap-2 text-[12.5px] tracking-[0.18em] uppercase hover:bg-neutral-900 hover:text-white bg-white">
                    <Sparkles size={15} /> Personnaliser
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-12 grid lg:grid-cols-[1fr_360px] gap-8 items-start">
                <ul className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
                  {cart.map((i) => (
                    <li key={i.key} className="p-5 flex gap-5">
                      <div className="w-24 sm:w-28 shrink-0">
                        <CartThumb item={i} />
                      </div>
                      <div className="min-w-0 grow">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-medium tracking-[0.02em] [overflow-wrap:anywhere]">{i.name}</p>
                            <p className="text-[13px] text-neutral-500 font-light mt-1 leading-relaxed">
                              {i.coupe ? `${coupeLabel(i.coupe)} · ` : ""}Couleur : {COULEUR_LABEL[i.color]} · Taille : {i.size}
                              {i.customText ? ` · « ${i.customText} »` : ""}
                            </p>
                            <p className="text-[13px] text-neutral-400 font-light tabular">{fmt(i.price)} l'unité</p>
                          </div>
                          <p className="font-semibold tabular whitespace-nowrap">{fmt(i.price * i.qty)}</p>
                        </div>
                        <div className="mt-5 flex flex-wrap items-center gap-5">
                          <div className="flex items-center border border-neutral-300">
                            <button onClick={() => setQty(i.key, i.qty - 1)} aria-label="Diminuer la quantité" className="slow w-11 h-11 flex items-center justify-center hover:bg-neutral-100"><Minus size={14} /></button>
                            <span className="w-10 text-center text-sm font-medium tabular">{i.qty}</span>
                            <button onClick={() => setQty(i.key, i.qty + 1)} aria-label="Augmenter la quantité" className="slow w-11 h-11 flex items-center justify-center hover:bg-neutral-100"><Plus size={14} /></button>
                          </div>
                          <button onClick={() => removeItem(i.key)} className="slow min-h-11 flex items-center gap-1.5 text-[11.5px] text-neutral-500 hover:text-black uppercase tracking-[0.14em]">
                            <Trash2 size={14} /> Retirer
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <aside className="border border-neutral-900 p-6 sm:p-7 bg-white">
                  <h2 className="text-[10.5px] tracking-[0.34em] uppercase text-neutral-500">Récapitulatif</h2>
                  <ul className="mt-5 space-y-2.5 text-[13px] font-light text-neutral-600">
                    {cart.map((i) => (
                      <li key={i.key} className="[overflow-wrap:anywhere] leading-relaxed">
                        {i.name} — {COULEUR_LABEL[i.color]}, taille {i.size} × {i.qty}
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-6 border-t border-neutral-200 pt-5 space-y-3.5 text-sm font-light">
                    <div className="flex justify-between"><dt className="text-neutral-500">Sous-total ({cartCount} article{cartCount > 1 ? "s" : ""})</dt><dd className="tabular">{fmt(subtotal)}</dd></div>
                    <div className="flex justify-between"><dt className="text-neutral-500">Livraison 24 à 48h</dt><dd className="tabular">{fmt(LIVRAISON)}</dd></div>
                    <div className="flex justify-between items-baseline border-t border-neutral-900 pt-4"><dt className="text-[11px] tracking-[0.3em] uppercase text-neutral-500">Total</dt><dd className="font-display text-[30px] font-semibold tabular leading-none">{fmt(total)}</dd></div>
                  </dl>
                  <a href={waLink(cartOrderMsg)} target="_blank" rel="noopener"
                    className="slow mt-7 w-full min-h-16 bg-[#1faa55] text-white flex items-center justify-center gap-2.5 text-[13px] tracking-[0.08em] uppercase font-semibold hover:bg-[#178a44] px-3 text-center">
                    <MessageCircle size={19} /> Confirmer ma commande sur WhatsApp
                  </a>
                  <p className="mt-3 text-center text-[13px] text-neutral-500 font-light leading-relaxed">Commande simple sur WhatsApp — on te confirme tout là-bas. {DELAI}.</p>
                  <button onClick={goBoutique} className="slow mt-5 w-full min-h-11 text-center text-[11.5px] tracking-[0.22em] uppercase text-neutral-500 hover:text-black flex items-center justify-center gap-2">
                    <ArrowLeft size={14} /> Continuer mes achats
                  </button>
                </aside>
              </div>
            )}
          </section>
        )}

        {/* ================= FAVORIS ================= */}
        {page === "favoris" && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <Breadcrumb items={[{ label: "Accueil", onClick: () => go("accueil") }, { label: "Boutique", onClick: goBoutique }, { label: "Favoris" }]} />
            <div className="mt-3"><BackButton label="Retour à la boutique" onClick={goBoutique} /></div>
            <h1 className="mt-8 font-display font-medium text-[clamp(2.6rem,6vw,4rem)] leading-[1.02]">Favoris</h1>
            <p className="text-neutral-500 font-light mt-4 max-w-2xl leading-relaxed">Les modèles que tu as mis de côté. Choisis couleur et taille, puis confirme sur WhatsApp.</p>
            {favs.length === 0 ? (
              <div className="mt-12 border border-neutral-200 bg-white p-10 text-center">
                <Heart size={34} className="mx-auto text-neutral-300" />
                <p className="mt-4 text-neutral-500 font-light">Aucun favori pour le moment — touche le cœur d'un t-shirt pour le garder ici.</p>
                <button onClick={goBoutique} className="slow mt-7 bg-neutral-900 text-white px-6 min-h-[52px] inline-flex items-center gap-2 text-[12.5px] tracking-[0.18em] uppercase hover:bg-neutral-700">
                  Voir la boutique <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                {PRODUCTS.filter((p) => favs.includes(p.id)).map((p, i) => (
                  <Reveal key={p.id} delay={i * 140}>{card(p)}</Reveal>
                ))}
              </div>
            )}
          </section>
        )}

      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="bg-[#0b0b0b] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div>
            <span className="bg-white w-14 h-14 flex items-center justify-center overflow-hidden">
              <img src={logoB} alt="Logo LA BONNE SCIENCE" className="w-full h-full object-contain" />
            </span>
            <p className="mt-5 font-semibold tracking-[0.22em] text-sm">LA BONNE SCIENCE</p>
            <p className="mt-3 text-neutral-400 font-light text-sm leading-[1.85]">Streetwear né à Abidjan. Blanc, Noir, Beige — et ton texte, si tu veux.</p>
            <button onClick={() => go("personnalisation")}
              className="slow mt-6 inline-flex items-center gap-2.5 text-[11px] tracking-[0.24em] uppercase border border-white/30 px-5 min-h-[48px] hover:bg-white hover:text-black">
              Personnaliser mon t-shirt <ArrowRight size={13} />
            </button>
          </div>
          <nav aria-label="Pages">
            <p className="flex items-center gap-3 text-[10.5px] tracking-[0.34em] uppercase text-neutral-500"><span className="w-6 h-px bg-neutral-700" aria-hidden="true" />Boutique</p>
            <ul className="mt-5 space-y-1 text-sm font-light">
              {NAV.slice(0, 4).map((n) => (
                <li key={n.id}><button onClick={n.action} className={`slow hover:text-white min-h-10 flex items-center tracking-[0.04em] ${n.active ? "text-white font-medium underline underline-offset-4" : "text-neutral-400"}`}>{n.label}</button></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Toutes les pages">
            <p className="flex items-center gap-3 text-[10.5px] tracking-[0.34em] uppercase text-neutral-500"><span className="w-6 h-px bg-neutral-700" aria-hidden="true" />Pages</p>
            <ul className="mt-5 space-y-1 text-sm font-light">
              {NAV.slice(4).map((n) => (
                <li key={n.id}><button onClick={n.action} className={n.id === "personnalisation"
                  ? "slow bg-[#ff6b00] text-white font-semibold hover:bg-[#e55d00] min-h-10 flex items-center tracking-[0.04em] px-3 mt-1"
                  : `slow hover:text-white min-h-10 flex items-center tracking-[0.04em] ${n.active ? "text-white font-medium underline underline-offset-4" : "text-neutral-400"}`}>{n.label}</button></li>
              ))}
              <li><a href={waLink("Bonjour LA BONNE SCIENCE !")} target="_blank" rel="noopener" className="slow text-neutral-400 hover:text-white min-h-10 flex items-center tracking-[0.04em]">WhatsApp +225 07 05 76 75 46</a></li>
            </ul>
          </nav>
          <div>
            <p className="flex items-center gap-3 text-[10.5px] tracking-[0.34em] uppercase text-neutral-500"><span className="w-6 h-px bg-neutral-700" aria-hidden="true" />L'essentiel</p>
            <ul className="mt-5 space-y-3 text-sm font-light text-neutral-400 leading-relaxed">
              <li>Oversize — <span className="tabular text-neutral-200">{fmt(PRIX_OVERSIZE)}</span> · Classique — <span className="tabular text-neutral-200">{fmt(PRIX_CLASSIQUE)}</span></li>
              <li>Couleurs : Blanc · Noir · Beige</li>
              <li>Classique S à XXL · Oversize dès XL</li>
              <li>{DELAI} — {fmt(LIVRAISON)}</li>
              <li>Commande simple sur WhatsApp</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8" aria-hidden="true">
          <p className="font-display italic text-center leading-[0.95] text-[clamp(3rem,11vw,8rem)] text-white/[0.07] select-none">La Bonne Science</p>
        </div>
        <div className="border-t border-white/10 pb-24 lg:pb-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap gap-2 items-center justify-between text-[12px] text-neutral-500 font-light">
            <span>© {new Date().getFullYear()} LA BONNE SCIENCE — Abidjan</span>
            <span className="tracking-[0.34em] uppercase">Ton design, ton style</span>
          </div>
        </div>
      </footer>

      {/* Aide WhatsApp flottante */}
      <a href={waLink("Bonjour LA BONNE SCIENCE, j'ai une question !")} target="_blank" rel="noopener"
        aria-label="Aide WhatsApp"
        className="slow fixed right-4 bottom-24 lg:bottom-6 z-40 bg-[#1faa55] text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.55)] flex items-center gap-2 px-5 min-h-[52px] hover:bg-[#178a44]">
        <MessageCircle size={20} />
        <span className="text-[12px] tracking-[0.14em] uppercase font-medium hidden sm:inline">Aide WhatsApp</span>
      </a>

      {/* Navigation mobile en bas : Accueil / Boutique / Panier / WhatsApp */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-neutral-300 grid grid-cols-4" aria-label="Navigation mobile">
        {([
          { id: "accueil", label: "Accueil", icon: <Home size={20} />, active: page === "accueil", action: () => go("accueil"), badge: 0 },
          { id: "boutique", label: "Boutique", icon: <Shirt size={20} />, active: page === "boutique" || page === "produit", action: goBoutique, badge: 0 },
          { id: "personnalisation", label: "Mon Design", icon: <Sparkles size={20} />, active: page === "personnalisation", action: () => go("personnalisation"), badge: 0 },
        ]).map((n) => (
          <button key={n.id} onClick={n.action} aria-label={n.label} aria-current={n.active ? "page" : undefined}
            className={n.id === "personnalisation"
              ? "slow relative min-h-[68px] flex flex-col items-center justify-center gap-1 text-[11px] bg-[#ff6b00] text-white font-semibold"
              : `slow relative min-h-[68px] flex flex-col items-center justify-center gap-1 text-[11px] ${n.active ? "text-black font-semibold bg-neutral-100" : "text-neutral-500"}`}>
            {n.active && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-black" aria-hidden="true" />}
            {n.icon}
            {n.label}
            {n.badge > 0 && <span className="absolute top-1.5 right-[calc(50%-20px)] bg-neutral-900 text-white text-[10px] font-semibold min-w-4 h-4 px-0.5 flex items-center justify-center tabular">{n.badge}</span>}
          </button>
        ))}
        <a href={waLink("Bonjour LA BONNE SCIENCE, j'ai une question !")} target="_blank" rel="noopener" aria-label="WhatsApp"
          className="slow relative min-h-[68px] flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#178a44]">
          <MessageCircle size={20} />
          WhatsApp
        </a>
      </nav>

      {/* Toast */}
      <div aria-live="polite" className={`slow fixed left-1/2 -translate-x-1/2 bottom-40 lg:bottom-6 z-50 bg-neutral-900 text-white px-5 py-3.5 text-sm font-light flex items-center gap-2 shadow-2xl max-w-[92vw] ${toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
        <Check size={16} className="shrink-0" /> <span className="[overflow-wrap:anywhere]">{toast}</span>
        {toast.includes("panier") && (
          <button onClick={() => go("panier")} className="ml-2 underline underline-offset-4 whitespace-nowrap font-normal min-h-8">Voir</button>
        )}
      </div>
    </div>
  );
}
