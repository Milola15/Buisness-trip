import Image from "next/image";

export default function Fondatrice() {
  return (
    <div className="grid items-center gap-12 md:grid-cols-[.7fr_1.2fr]">
      <div className="mx-auto w-full max-w-sm border border-or-fonce/60 p-3">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/eve-konan.jpg"
            fill
            sizes="(min-width: 768px) 30vw, 90vw"
            alt="Portrait d’Eve Konan, fondatrice de N&K Global Business, bras croisés, en tenue bordeaux sur fond bleu-vert"
            className="object-cover object-[center_20%]"
          />
        </div>
      </div>
      <div className="max-w-xl">
        <h2 className="font-display text-3xl font-semibold text-marine">Eve Konan</h2>
        <p className="mt-1 font-semibold text-or-fonce">Fondatrice de N&amp;K Global Business</p>
        <p className="mt-5 text-brume">Franco-ivoirienne, Eve Konan puise dans ses deux cultures et son expérience entrepreneuriale pour créer des passerelles entre les ambitions et les opportunités internationales.</p>
        <p className="mt-3 text-brume">À travers N&amp;K Global Business, elle accompagne les porteurs de projets avec écoute, préparation et engagement. Chaque accompagnement est pensé pour répondre aux besoins et aux objectifs de chacun.</p>
        <p className="mt-6 border-l-4 border-or pl-5 font-display text-2xl text-marine">Connecter les ambitions aux opportunités internationales.</p>
      </div>
    </div>
  );
}
