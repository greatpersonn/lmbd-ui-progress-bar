import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "./Progress";

const meta: Meta<typeof Progress> = {
  title: "UI/Action Progress",
  component: Progress,
  args: {
    label: "Какой-то текст",
    value: 45,
    timeLeft: "10 сек",
  },
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: {
    label: "Что-то делаем....",
    value: 33,
    timeLeft: "10 сек"
  }
};

export const SmallText: Story = {
  args: {
    label: "Связываем...",
    value: 47,
    timeLeft: "8 сек",
  },
};

export const MediumText: Story = {
  args: {
    label: "Промываем золото",
    value: 77,
    timeLeft: "20 сек",
  },
};

export const LongText: Story = {
  args: {
    label: "Разделываем тушу животного большим ножиком",
    value: 54,
    timeLeft: "60 сек",
  },
};
