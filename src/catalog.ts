import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react";
import { shadcnComponentDefinitions } from "@json-render/shadcn/catalog";

export const catalog = defineCatalog(schema, {
  components: {
    Card: shadcnComponentDefinitions.Card,
    Stack: shadcnComponentDefinitions.Stack,
    Heading: shadcnComponentDefinitions.Heading,
    Button: shadcnComponentDefinitions.Button,
    Input: shadcnComponentDefinitions.Input,
    Text: shadcnComponentDefinitions.Text,
    Alert: shadcnComponentDefinitions.Alert,
    Badge: shadcnComponentDefinitions.Badge,
    Separator: shadcnComponentDefinitions.Separator,
  },
  actions: {
    submit: {
      description: "Submit the form",
      handler: async (context: any) => {
        context.setState("/submitted", true);
      }
    },
    reset: {
      description: "Reset the form",
      handler: async (context: any) => {
        context.setState("/submitted", false);
      }
    }
  },
});
