import { defineRegistry, Renderer, JSONUIProvider } from "@json-render/react";
import { shadcnComponents } from "@json-render/shadcn";
import { catalog } from "./catalog";

const { registry } = defineRegistry(catalog, {
  components: {
    Card: shadcnComponents.Card,
    Stack: shadcnComponents.Stack,
    Heading: shadcnComponents.Heading,
    Button: shadcnComponents.Button,
    Input: shadcnComponents.Input,
    Text: shadcnComponents.Text,
    Alert: shadcnComponents.Alert,
    Badge: shadcnComponents.Badge,
    Separator: shadcnComponents.Separator,
  },
  actions: {
    submit: async (ctx: any) => {
        ctx?.setState("/submitted", true);
    },
    reset: async (ctx: any) => {
        ctx?.setState("/submitted", false);
    }
  }
});

const spec = {
  root: "card-1",
  elements: {
    "card-1": {
      type: "Card",
      props: { 
        title: "Security Console", 
        description: "Terminal Session 882-Alpha" 
      },
      children: ["main-stack"],
    },
    "main-stack": {
      type: "Stack",
      props: { gap: 6 },
      children: ["badge-row", "separator-1", "metrics-stack", "separator-2", "form-stack", "success-msg"],
    },
    "badge-row": {
      type: "Stack",
      props: { direction: "row", gap: 2 },
      children: ["status-badge", "region-badge"],
    },
    "status-badge": {
      type: "Badge",
      props: { variant: "default", text: "Online" },
      children: [],
    },
    "region-badge": {
      type: "Badge",
      props: { variant: "outline", text: "EU-West-1" },
      children: [],
    },
    "separator-1": {
      type: "Separator",
      props: {},
      children: [],
    },
    "metrics-stack": {
      type: "Stack",
      props: { gap: 3 },
      children: ["metrics-heading", "metrics-grid"],
    },
    "metrics-heading": {
      type: "Heading",
      props: { level: 4, text: "System Health" },
      children: [],
    },
    "metrics-grid": {
      type: "Stack",
      props: { direction: "row", gap: 6 },
      children: ["cpu-info", "mem-info"],
    },
    "cpu-info": {
      type: "Stack",
      props: { gap: 1 },
      children: ["cpu-label", "cpu-val"],
    },
    "cpu-label": {
      type: "Text",
      props: { text: "CPU Usage", className: "text-xs text-slate-500 font-medium uppercase" },
      children: [],
    },
    "cpu-val": {
      type: "Text",
      props: { text: "14.2%", className: "text-lg font-bold text-slate-900" },
      children: [],
    },
    "mem-info": {
      type: "Stack",
      props: { gap: 1 },
      children: ["mem-label", "mem-val"],
    },
    "mem-label": {
      type: "Text",
      props: { text: "Memory", className: "text-xs text-slate-500 font-medium uppercase" },
      children: [],
    },
    "mem-val": {
      type: "Text",
      props: { text: "2.4 GB", className: "text-lg font-bold text-slate-900" },
      children: [],
    },
    "separator-2": {
      type: "Separator",
      props: {},
      children: [],
    },
    "form-stack": {
      type: "Stack",
      props: { gap: 4 },
      children: ["input-1", "button-1"],
      visible: [{ "$state": "/submitted", "not": true as const }],
    },
    "input-1": {
      type: "Input",
      props: { 
        placeholder: "Enter authorization code...", 
        label: "Operator ID",
      },
      children: [],
    },
    "button-1": {
      type: "Button",
      props: { 
        label: "Authorize Session", 
        variant: "default", 
        action: "submit",
        className: "w-full" 
      },
      children: [],
    },
    "success-msg": {
      type: "Stack",
      props: { gap: 4 },
      visible: [{ "$state": "/submitted" }],
      children: ["alert-1", "reset-button"],
    },
    "alert-1": {
      type: "Alert",
      props: { 
        title: "Authorization Granted", 
        description: "Full access enabled for the current region.",
        variant: "default"
      },
      children: [],
    },
    "reset-button": {
      type: "Button",
      props: { 
        label: "Revoke Credentials", 
        variant: "outline", 
        action: "reset",
        className: "w-full"
      },
      children: [],
    },
  },
};

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-[400px] shadow-2xl rounded-xl overflow-hidden bg-white">
        <JSONUIProvider registry={registry}>
          <Renderer spec={spec as any} registry={registry} />
        </JSONUIProvider>
      </div>
    </div>
  );
}

export default App;
