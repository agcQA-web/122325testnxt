import type { Meta, StoryObj } from "@storybook/react";
import { DeepDive } from "@/components/DeepDive";

const meta = {
  title: "Components/DeepDive",
  component: DeepDive,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "bordered", "elevated"],
      description: "The variant style of the component",
    },
    title: {
      control: { type: "text" },
      description: "Title of the deep dive section",
    },
    description: {
      control: { type: "text" },
      description: "Description or subtitle",
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default variant with title, description, and basic content */
export const Default: Story = {
  args: {
    title: "Property Highlights",
    description: "Discover what makes this place special",
    children: (
      <div className="space-y-2">
        <p className="text-airbnb-charcoal">
          This stunning property offers breathtaking views and modern amenities. 
          Perfect for families or groups looking for a memorable getaway.
        </p>
      </div>
    ),
  },
};

/** All three variants displayed for comparison */
export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 max-w-4xl">
      <DeepDive 
        variant="default" 
        title="Default Variant"
        description="Clean and minimal styling"
      >
        <p className="text-airbnb-charcoal">
          This is the default variant with a simple white background and rounded corners.
        </p>
      </DeepDive>

      <DeepDive 
        variant="bordered" 
        title="Bordered Variant"
        description="Subtle border for definition"
      >
        <p className="text-airbnb-charcoal">
          This variant includes a 2px gray border to create visual separation from the background.
        </p>
      </DeepDive>

      <DeepDive 
        variant="elevated" 
        title="Elevated Variant"
        description="Lifted appearance with shadow"
      >
        <p className="text-airbnb-charcoal">
          This variant features a shadow to create depth and make the content appear elevated.
        </p>
      </DeepDive>
    </div>
  ),
};

/** DeepDive with rich formatted content like lists and links */
export const WithRichContent: Story = {
  render: () => (
    <DeepDive 
      variant="elevated"
      title="House Rules & Policies"
      description="Please review these important details before booking"
    >
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-airbnb-charcoal mb-2">Check-in / Check-out</h4>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            <li>Check-in: After 3:00 PM</li>
            <li>Check-out: Before 11:00 AM</li>
            <li>Self check-in with lockbox</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-airbnb-charcoal mb-2">House Rules</h4>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            <li>No smoking</li>
            <li>No pets allowed</li>
            <li>No parties or events</li>
            <li>Quiet hours: 10:00 PM - 8:00 AM</li>
          </ul>
        </div>
      </div>
    </DeepDive>
  ),
};

/** Minimal usage with only title and children content */
export const TitleOnly: Story = {
  args: {
    variant: "bordered",
    title: "Guest Reviews",
    children: (
      <div className="space-y-3">
        <p className="text-airbnb-charcoal">
          "Amazing property with stunning views! The host was incredibly responsive and helpful."
        </p>
        <p className="text-sm text-gray-500">— Sarah M., March 2024</p>
      </div>
    ),
  },
};
