import type { Meta, StoryObj } from "@storybook/react";
import QuoteBlock from "./QuoteBlock";

const meta: Meta<typeof QuoteBlock> = {
  title: "Editorial/QuoteBlock",
  component: QuoteBlock,
};

export default meta;
type Story = StoryObj<typeof QuoteBlock>;

export const Light: Story = {
  args: {
    quote:
      "Caracas y Venezuela no se entienden desde un mirador. Se leen caminando sus centros fundacionales.",
    cite: "Monograph on Venezuela — Venezuela Interiores",
  },
};
