import type { Meta, StoryObj } from "@storybook/react";
import Timeline from "./Timeline";

const meta: Meta<typeof Timeline> = {
  title: "Editorial/Timeline",
  component: Timeline,
};

export default meta;
type Story = StoryObj<typeof Timeline>;

export const CaracasCentro: Story = {
  args: {
    items: [
      {
        year: "1567",
        title: "Fundación de Santiago de León de Caracas",
        detail: "Trazado inicial de damero alrededor de la Plaza Mayor, hoy Plaza Bolívar.",
      },
      {
        year: "1783",
        title: "Casa Natal del Libertador",
        detail: "Nacimiento de Simón Bolívar entre San Jacinto y Traposos.",
      },
      {
        year: "1870s",
        title: "Reordenamiento republicano",
        detail: "Consolidación de fachadas institucionales y paseos cívicos.",
      },
    ],
  },
};
