import { HeroUIProvider, Card, CardBody, CardFooter, Chip, Link } from "@heroui/react";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <HeroUIProvider>
      <section id="proyectos" className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <Card
              key={p.name}
              shadow="sm"
              className="flex border border-neutral-200 dark:border-neutral-800"
            >
              <div className={`bg-gradient-to-br ${p.gradient} flex min-h-36 flex-col justify-end gap-1 p-5 text-white`}>
                <span className="text-3xl" aria-hidden="true">{p.emoji}</span>
                <h3 className="text-xl font-extrabold">{p.name}</h3>
                <span className="font-mono text-xs opacity-90">{p.meta}</span>
              </div>
              <CardBody className="flex flex-1 flex-col gap-3">
                <p className="flex-1 text-sm text-neutral-600 dark:text-neutral-400">{p.description}</p>
                <ul className="grid gap-1 text-sm">
                  {p.features.map((f) => (
                    <li key={f}>
                      <span className="font-bold text-secondary">✓ </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-1 flex flex-wrap gap-2">
                  <Chip size="sm" variant="flat" color="primary">Producto vivo</Chip>
                </div>
              </CardBody>
              <CardFooter>
                <Link href={p.url} target="_blank" rel="noopener" color="primary" showAnchorIcon>
                  {p.linkLabel}
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </HeroUIProvider>
  );
}
