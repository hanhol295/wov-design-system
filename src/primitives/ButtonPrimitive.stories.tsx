import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonPrimitive } from "./ButtonPrimitive";

const meta = {
  title: "Primitives/ButtonPrimitive",
  component: ButtonPrimitive,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An intentionally unstyled button primitive. It preserves native button semantics and leaves visual treatment to the consuming layer."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Visible button label or composed React content."
    },
    disabled: {
      control: "boolean",
      description: "Uses the native disabled state."
    },
    type: {
      control: "select",
      options: ["button", "submit", "reset"],
      description: "Native button type. Defaults to button."
    },
    onClick: {
      action: "clicked",
      description: "Native click handler."
    }
  },
  args: {
    children: "Continue",
    disabled: false,
    type: "button"
  }
} satisfies Meta<typeof ButtonPrimitive>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    children: "Unavailable",
    disabled: true
  }
};

export const ComposedContent: Story = {
  args: {
    children: (
      <span>
        <strong>Save</strong> draft
      </span>
    )
  }
};
