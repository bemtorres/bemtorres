import { HeroUIProvider, Card, CardHeader, CardBody, Button } from "@heroui/react";
import { socials } from "../data/profile";

export default function Contact() {
  return (
    <HeroUIProvider>
      <section id="contacto" className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <Card shadow="sm" className="border border-neutral-200 dark:border-neutral-800">
            <CardHeader>
              <h3 className="text-xl font-extrabold">Encuéntrame aquí</h3>
            </CardHeader>
            <CardBody className="grid gap-2 pt-0">
              <p className="mb-2 text-sm text-neutral-600 dark:text-neutral-400">
                Respondo más rápido por LinkedIn. El código vive en GitHub y las clases en Café y Código.
              </p>
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-3 rounded-xl border border-neutral-200 p-3 transition-colors hover:border-primary dark:border-neutral-800"
                >
                  <span
                    className={`${s.iconClass} grid h-10 w-10 flex-none place-items-center rounded-lg font-bold text-white`}
                    aria-hidden="true"
                  >
                    {s.icon}
                  </span>
                  <span>
                    <span className="block font-bold">{s.name}</span>
                    <span className="block font-mono text-xs text-neutral-500 dark:text-neutral-400">
                      {s.detail}
                    </span>
                  </span>
                </a>
              ))}
            </CardBody>
          </Card>

          <Card shadow="sm" className="border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
            <CardHeader>
              <h3 className="text-xl font-extrabold">Colaboremos</h3>
            </CardHeader>
            <CardBody className="gap-4 pt-0">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                ¿Un taller para tu equipo? ¿Un curso para tu institución? ¿Un producto que construir
                juntos? Cuéntame tu idea.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  as="a"
                  href="https://www.linkedin.com/in/benjamin-mora-torres/"
                  target="_blank"
                  rel="noopener"
                  color="primary"
                  variant="shadow"
                >
                  Escríbeme en LinkedIn
                </Button>
                <Button
                  as="a"
                  href="https://cafeycodigo.org/cursos/"
                  target="_blank"
                  rel="noopener"
                  variant="bordered"
                >
                  Curso gratis
                </Button>
              </div>
              <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                ⚡ Respuesta en 24–48 h · 🌎 Español · remoto / Santiago
              </p>
            </CardBody>
          </Card>
        </div>
      </section>
    </HeroUIProvider>
  );
}
