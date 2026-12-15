// Contenu du portfolio : chaque collection lit des fichiers de src/content/ et vérifie leurs champs.
// Si un champ manque ou est mal écrit, « npm run dev » / « npm run build » s'arrête et indique le fichier et le champ.
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const texte = (champ) => z.string({ error: `${champ} : champ obligatoire (du texte)` }).min(1, { error: `${champ} : ne peut pas être vide` });

// Un fichier .md par projet : les champs en tête, le dessin ASCII en dessous.
const projets = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projets' }),
  schema: z.object({
    code: texte('code'),
    titre: texte('titre'),
    description: texte('description'),
    tags: texte('tags'),
    fichier: texte('fichier'),
    fictif: z.boolean({ error: 'fictif : écris true ou false' }).default(false),
    // Facultatif : lien affiché à la fin de la description (rapport, code…). Adresse complète https://… ou fichier du site (/documents/…).
    lien: z.string().regex(/^(https?:\/\/|\/)\S+$/, { error: 'lien : adresse complète https://… ou fichier du site commençant par /' }).optional(),
    lienTexte: z.string().min(1).default('voir'),
  }),
});

// Un fichier .md par carte du cursus, triées par nom de fichier.
const cursus = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cursus' }),
  schema: z.object({
    etiquette: texte('etiquette'),
    titre: texte('titre'),
    lieu: texte('lieu'),
  }),
});

// La pellicule, dans l'ordre du fichier.
const photos = defineCollection({
  loader: file('src/content/photos.yaml'),
  schema: z.object({
    fichier: z.string().regex(/\.(jpe?g|png|webp|avif)$/i, { error: 'fichier : nom d’image attendu (.jpg, .png, .webp ou .avif)' }),
    ratio: z.string().regex(/^\d+\/\d+$/, { error: 'ratio : écris largeur/hauteur, par exemple 3/2' }),
    titre: texte('titre'),
    legende: texte('legende'),
  }),
});

// Réseaux, e-mail et CV : "" tant que le lien n'existe pas (bouton grisé).
const liens = defineCollection({
  loader: file('src/content/liens.yaml'),
  schema: z.object({
    url: z.string().refine((v) => v === '' || /^https?:\/\/\S+$/.test(v) || /^\/\S+$/.test(v) || /^(mailto:)?[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), {
      error: 'url : laisse "" ou écris une adresse complète https://…, un fichier du site /documents/… (pour email : ton@adresse.fr)',
    }),
  }),
});

export const collections = { projets, cursus, photos, liens };
