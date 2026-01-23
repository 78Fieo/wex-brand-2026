import { createCatalog, ActionSchema } from "@json-render/core";
import { z } from "zod";

const toneEnum = z.enum(["neutral", "info", "warning", "danger", "success"]);

export const jsonRenderCatalog = createCatalog({
  name: "WexAdaptiveFlow",
  validation: "warn",
  components: {
    Card: {
      props: z.object({
        title: z.string(),
        subtitle: z.string().optional(),
        tone: toneEnum.optional(),
        badge: z.string().optional(),
      }),
      hasChildren: true,
    },
    Section: {
      props: z.object({
        title: z.string().optional(),
      }),
      hasChildren: true,
    },
    Text: {
      props: z.object({
        text: z.string(),
        variant: z.enum(["body", "muted", "label", "emphasis", "small"]).optional(),
      }),
    },
    StatusPill: {
      props: z.object({
        label: z.string(),
        tone: toneEnum.optional(),
      }),
    },
    KeyValue: {
      props: z.object({
        label: z.string(),
        value: z.string().optional(),
        valuePath: z.string().optional(),
        hint: z.string().optional(),
      }),
    },
    Button: {
      props: z.object({
        label: z.string(),
        variant: z.enum(["primary", "secondary", "ghost"]).optional(),
        action: ActionSchema,
      }),
    },
    Input: {
      props: z.object({
        label: z.string(),
        placeholder: z.string().optional(),
        valuePath: z.string(),
        type: z.enum(["text", "date", "number", "email"]).optional(),
      }),
    },
    Select: {
      props: z.object({
        label: z.string(),
        valuePath: z.string(),
        options: z.array(
          z.object({
            label: z.string(),
            value: z.string(),
          })
        ),
      }),
    },
    Divider: {
      props: z.object({
        label: z.string().optional(),
      }),
    },
  },
  actions: {
    submit_form: {
      description: "Submit a workflow form or upload.",
      params: z.object({
        summary: z.string().optional(),
        flow: z.string().optional(),
        target: z.string().optional(),
      }),
    },
    upload_file: {
      description: "Trigger a file upload flow.",
      params: z.object({
        summary: z.string().optional(),
        target: z.string().optional(),
        fileType: z.string().optional(),
      }),
    },
    open_details: {
      description: "Open a details view or side panel.",
      params: z.object({
        summary: z.string().optional(),
        target: z.string().optional(),
      }),
    },
    confirm_action: {
      description: "Confirm or approve an action.",
      params: z.object({
        summary: z.string().optional(),
        target: z.string().optional(),
      }),
    },
  },
});
