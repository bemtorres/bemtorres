import { HeroUIProvider, Card, CardHeader, CardBody, Avatar, Chip } from "@heroui/react";
import { jobs } from "../data/profile";

export default function Experience() {
  return (
    <HeroUIProvider>
      <section id="experiencia" className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-4">
          {jobs.map((job) => (
            <Card key={job.org} shadow="sm" className="border border-neutral-200 dark:border-neutral-800">
              <CardHeader className="items-start gap-4">
                <Avatar name={job.initials} className={`${job.avatarClass} flex-none`} size="lg" />
                <div>
                  <p className="font-mono text-xs font-semibold text-primary">{job.org}</p>
                  <h3 className="text-lg font-bold">{job.role}</h3>
                </div>
              </CardHeader>
              <CardBody className="pt-0">
                <p className="mb-1 font-semibold">{job.title}</p>
                <p className="mb-3 text-sm text-neutral-600 dark:text-neutral-400">{job.description}</p>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <Chip key={t} size="sm" variant="flat">
                      {t}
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
