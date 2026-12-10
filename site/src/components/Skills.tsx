import { HeroUIProvider, Card, CardHeader, CardBody, Chip } from "@heroui/react";
import { skillGroups } from "../data/profile";

export default function Skills() {
  return (
    <HeroUIProvider>
      <section id="habilidades" className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((g) => (
            <Card key={g.title} shadow="sm" className="border border-neutral-200 dark:border-neutral-800">
              <CardHeader className="gap-3">
                <span className="text-2xl" aria-hidden="true">{g.icon}</span>
                <h3 className="text-lg font-bold">{g.title}</h3>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="mb-3 text-sm text-neutral-600 dark:text-neutral-400">{g.description}</p>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <Chip key={s} size="sm" variant="flat" color={g.color}>
                      {s}
                    </Chip>
                  ))}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>
    </HeroUIProvider>
  );
}
