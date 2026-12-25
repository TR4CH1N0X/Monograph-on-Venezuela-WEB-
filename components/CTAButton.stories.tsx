import type { Meta, StoryObj } from "@storybook/react";
import CTAButton from "./CTAButton";

const meta: Meta<typeof CTAButton> = {
  title: "Editorial/CTAButton",
  component: CTAButton,
};

export default meta;
type Story = StoryObj<typeof CTAButton>;

export const PrimaryBrass: Story = {
  args: {
    href: "/es/reservar",
    variant: "primary",
    children: "Planificar ruta privada",
  },
};

export const SecondaryLight: Story = {
  args: {
    href: "/es/volumes",
    variant: "secondary",
    children: "Explorar 72 volúmenes",
  },
};
