import type { Meta, StoryObj } from "@storybook/react";
import { Test } from "@/components/Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { type: "text" },
      description: "Additional content to render below the headers",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the container",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The basic Test component showing three identical headers */
export const Default: Story = {
  args: {},
};

/** Test component with additional content below the headers */
export const WithChildren: Story = {
  args: {
    children: (
      <p className="text-gray-600 mt-4">
        This is additional content that appears below the headers.
      </p>
    ),
  },
};

/** Test component with custom CSS classes applied */
export const WithCustomStyling: Story = {
  args: {
    className: "p-4 border-2 border-gray-300 rounded-lg bg-gray-50",
  },
};
