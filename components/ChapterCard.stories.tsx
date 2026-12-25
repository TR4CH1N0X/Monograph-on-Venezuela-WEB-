import type { Meta, StoryObj } from "@storybook/react";
import ChapterCard from "./ChapterCard";

const meta: Meta<typeof ChapterCard> = {
  title: "Editorial/ChapterCard",
  component: ChapterCard,
};

export default meta;
type Story = StoryObj<typeof ChapterCard>;

export const VerifiedPhoto: Story = {
  args: {
    href: "/es/volumes/caracas/vol-1",
    title: "Caracas — Vol I: Centro Histórico",
    kicker: "Caracas · Vol 1",
    excerpt: "Piedra, cal y Libertador en el núcleo fundacional de 1567.",
    image: "/images/caracas-museo-sacro.webp",
    alt: "Sala interior del Museo Sacro de Caracas",
    coordinates: "10.5057° N, 66.9139° W",
    validationStatus: "verificado",
  },
};

export const PendingPhotoPlate: Story = {
  args: {
    href: "/es/volumes/falcon/vol-1",
    title: "Falcón — Vol I: Coro",
    kicker: "Falcón · Vol 1",
    excerpt: "Patrimonio UNESCO 1993: arquitectura en tierra, bahareque y adobe.",
    image: "a validar",
    alt: "Falcón Vol I Coro — fotografía pendiente",
    coordinates: "11.3950° N, 69.6816° W",
    validationStatus: "lugares-verificados-fotos-a-validar",
  },
};
