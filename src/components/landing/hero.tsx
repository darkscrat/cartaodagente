import LeadForm from './lead-form';

export default function Hero() {
  return (
    <section id="contact" className="py-12 sm:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col justify-center space-y-4 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Tá quase na hora de você <span className="text-primary">descobrir</span> esse segredo.
              </h1>
              <h2 className="text-lg font-bold tracking-tighter sm:text-xl">Temos <span className="text-primary">CERTEZA</span> que Canaã dos Carajás nunca mais será a mesma.</h2>
              <p className="max-w-[600px] text-foreground/90 md:text-xl mx-auto lg:mx-0">
                Uma mudança grandiosa está a caminho, e Canaã dos Carajás não será mais a mesma. O que vamos revelar dará uma <span className="text-primary">grande vantagem</span> para quem <span className="text-primary">descobrir</span> primeiro.
              </p>
               <p className="max-w-[600px] text-foreground/90 md:text-lg mx-auto lg:mx-0">
                Estamos nas etapas finais. Apenas um grupo seleto de pessoas terá o acesso antecipado. Não deixe essa oportunidade passar. Coloque seus dados abaixo e <span className="text-primary">garanta seu lugar</span> na lista exclusiva que vai descobrir o segredo antes de todo mundo!
              </p>
            </div>
          </div>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
