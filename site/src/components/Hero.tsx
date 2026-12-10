import { HeroUIProvider, Button, Chip, Card, CardBody } from "@heroui/react";

const stats = [
  { value: "+28", label: "cursos gratuitos" },
  { value: "3", label: "instituciones" },
  { value: "3", label: "productos vivos" },
];

export default function Hero() {
  return (
    <HeroUIProvider>
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Chip color="success" variant="flat" className="mb-5 font-mono text-xs">
            ● Disponible para docencia · charlas · colaboraciones
          </Chip>
          <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Benjamín Mora Torres
          </h1>
          <p className="mb-3 text-xl font-bold text-primary">
            Ingeniero en Informática · Docente · Constructor de EdTech
          </p>
          <p className="mb-7 max-w-xl text-neutral-600 dark:text-neutral-400">
            Creo que <strong>la IA puede escribir código, pero tú debes saber qué construir</strong>:
            enseño lógica, criterio y arquitectura en Santiago, Chile — en el aula y en plataformas
            que ya usan cientos de estudiantes.
          </p>
          <div className="mb-7 flex flex-wrap gap-3">
            <Button as="a" href="#proyectos" color="primary" variant="shadow" size="lg">
              Ver proyectos
            </Button>
            <Button
              as="a"
              href="https://cafeycodigo.org"
              target="_blank"
              rel="noopener"
              variant="bordered"
              size="lg"
            >
              ☕ Café y Código
            </Button>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
            <span>📍 Santiago, Chile</span>
            <span>🏫 Santo Tomás · Duoc UC · INACAP</span>
          </div>
        </div>

        <div className="grid gap-4">
          {stats.map((s) => (
            <Card key={s.label} shadow="sm" className="border border-neutral-200 dark:border-neutral-800">
              <CardBody className="flex flex-row items-center gap-4 py-4">
                <span className="text-3xl font-extrabold text-primary">{s.value}</span>
                <span className="text-sm text-neutral-600 dark:text-neutral-400">{s.label}</span>
              </CardBody>
            </Card>
          ))}
          <Card className="bg-neutral-900 text-white dark:bg-neutral-800" shadow="sm">
            <CardBody className="py-4 font-mono text-xs leading-relaxed">
              <span className="text-neutral-400"># lo que me mueve</span>
              <br />
              mision = &quot;hacer la programación accesible para todos&quot;
              <br />
              metodo = &quot;rutas claras + práctica + calma&quot;
            </CardBody>
          </Card>
        </div>
      </section>
    </HeroUIProvider>
  );
}
