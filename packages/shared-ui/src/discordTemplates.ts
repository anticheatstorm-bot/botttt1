export type DiscordStyle = "Primary" | "Secondary" | "Success" | "Danger" | "Link";

export interface DiscordButtonTemplate {
  type: "button";
  customId: string;
  label: string;
  style: DiscordStyle;
  disabled?: boolean;
  emoji?: string;
  url?: string;
}

export interface DiscordMenuOption {
  label: string;
  value: string;
  description?: string;
  emoji?: string;
  default?: boolean;
}

export interface DiscordMenuTemplate {
  type: "select";
  customId: string;
  placeholder?: string;
  minValues?: number;
  maxValues?: number;
  disabled?: boolean;
  options: DiscordMenuOption[];
}

export interface DiscordModalInput {
  type: "input";
  customId: string;
  label: string;
  style: "Short" | "Paragraph";
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  placeholder?: string;
  value?: string;
}

export interface DiscordModalTemplate {
  type: "modal";
  customId: string;
  title: string;
  inputs: DiscordModalInput[];
}

export const discordComponentTemplates = {
  button: (data: Omit<DiscordButtonTemplate, "type">): DiscordButtonTemplate => ({
    type: "button",
    style: "Primary",
    ...data,
  }),
  menu: (data: Omit<DiscordMenuTemplate, "type">): DiscordMenuTemplate => ({
    type: "select",
    minValues: 1,
    maxValues: 1,
    ...data,
  }),
  modal: (data: Omit<DiscordModalTemplate, "type">): DiscordModalTemplate => ({
    type: "modal",
    ...data,
  }),
};
