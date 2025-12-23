import type { Meta, StoryObj } from "@storybook/react";
import { DefaultButton } from "@/components/DefaultButton";
import { Search, ArrowRight, Loader2 } from "lucide-react";

const meta = {
  title: "Components/DefaultButton",
  component: DefaultButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "outline", "destructive"],
      description: "The variant style of the button",
    },
    children: {
      control: { type: "text" },
      description: "Button content",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the button is disabled",
    },
    isLoading: {
      control: { type: "boolean" },
      description: "Whether the button is in a loading state",
    },
  },
} satisfies Meta<typeof DefaultButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default button showcasing all variants with interactive controls */
export const Default: Story = {
  args: {
    variant: "secondary",
    children: "Button",
  },
};

/** Primary variant - coral colored button for main CTAs */
export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Primary Button",
  },
};

/** Secondary variant - charcoal colored button */
export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary Button",
  },
};

/** Outline variant - bordered button with transparent background */
export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline Button",
  },
};

/** Destructive variant - red colored button for dangerous actions */
export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Delete Item",
  },
};

/** Button with icon content commonly used in search and navigation */
export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center">
      <DefaultButton variant="primary" className="flex items-center gap-2">
        <Search className="w-4 h-4" />
        Search
      </DefaultButton>
      <DefaultButton variant="secondary" className="flex items-center gap-2">
        Continue
        <ArrowRight className="w-4 h-4" />
      </DefaultButton>
    </div>
  ),
};

/** Button in disabled state showing reduced opacity and no interaction */
export const DisabledState: Story = {
  args: {
    variant: "primary",
    children: "Disabled Button",
    disabled: true,
  },
};

/** Button in loading state with spinner */
export const LoadingState: Story = {
  render: () => (
    <DefaultButton variant="primary" isLoading className="flex items-center gap-2">
      <Loader2 className="w-4 h-4 animate-spin" />
      Loading...
    </DefaultButton>
  ),
};

/** All variants displayed together for comparison */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center">
      <DefaultButton variant="primary">Primary</DefaultButton>
      <DefaultButton variant="secondary">Secondary</DefaultButton>
      <DefaultButton variant="outline">Outline</DefaultButton>
      <DefaultButton variant="destructive">Destructive</DefaultButton>
    </div>
  ),
};
