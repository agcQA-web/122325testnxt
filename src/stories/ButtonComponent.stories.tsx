import type { Meta, StoryObj } from "@storybook/react";
import { ButtonComponent } from "@/components/ButtonComponent";

const meta = {
  title: "Components/ButtonComponent",
  component: ButtonComponent,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "radio" },
      options: ["outline-charcoal", "outline-coral", "outline-subtle"],
      description: "The variant style of the button",
    },
    children: {
      control: { type: "text" },
      description: "Button text content",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the button is disabled",
    },
  },
} satisfies Meta<typeof ButtonComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default button with outline-charcoal variant */
export const Default: Story = {
  args: {
    variant: "outline-charcoal",
    children: "Outline Button",
  },
};

/** Button with coral outline styling */
export const CoralVariant: Story = {
  args: {
    variant: "outline-coral",
    children: "Coral Outline",
  },
};

/** Button with subtle gray outline styling */
export const SubtleVariant: Story = {
  args: {
    variant: "outline-subtle",
    children: "Subtle Outline",
  },
};
