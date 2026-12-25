import type { Meta, StoryObj } from "@storybook/react";
import Hero from "./Hero";

const meta: Meta<typeof Hero> = {
  title: "Editorial/Hero",
  component: Hero,
};

export default meta;
type Story = StoryObj<typeof Hero>;

export const Default: Story = {
  args: {
    eyebrow: "Venezuela Interiores · Serie Monográfica de 72 Volúmenes",
    title: "Historia que se camina.",
    subtitle:
      "Monografías editoriales de las 24 entidades de Venezuela para viajeros que buscan patrimonio arquitectónico.",
    image: "/images/caracas-plaza-bolivar.webp",
    imageAlt: "Plaza Bolívar de Caracas al atardecer",
    primary: { label: "Explorar 72 volúmenes", href: "/es/volumes" },
    secondary: { label: "Caracas · 4 Capítulos", href: "/es/capitulos" },
    stats: [
      { value: "24", label: "Entidades federales" },
      { value: "72", label: "Volúmenes MDX" },
      { value: "< 30s", label: "Lectura ejecutiva" },
    ],
  },
};
