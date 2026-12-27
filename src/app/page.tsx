import { Button } from "@heroui/react";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center gap-8 px-6 py-16">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-muted">UTI App</p>
        <h1 className="text-3xl font-semibold tracking-tight">Gestión hospitalaria y ficha clínica</h1>
        <p className="max-w-xl text-base leading-7 text-muted">
          Base del proyecto lista. El siguiente paso es definir las tablas y la ficha de pacientes.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button>Acción principal</Button>
        <Button variant="secondary">Acción secundaria</Button>
        <Button variant="danger">Eliminar</Button>
      </div>
    </main>
  );
}
