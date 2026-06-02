import type { Meta, StoryObj } from "@storybook/react-vite";

import { colorScaleSteps, colorScales, semanticColors } from "./colors";

const meta = {
  title: "Foundations/Colors",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "World of Volvo color token scales. Each group has 11 steps from 0 to 1000; Figma source colors are marked with their original variable names."
      }
    }
  }
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const pageStyle = {
  minHeight: "100vh",
  padding: "32px",
  background: semanticColors.surface.secondary,
  color: colorScales.black.scale[1000],
  fontFamily:
    'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
} satisfies React.CSSProperties;

const groupStyle = {
  display: "grid",
  gap: "10px",
  marginBlockEnd: "28px"
} satisfies React.CSSProperties;

const rowStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(11, minmax(72px, 1fr))",
  gap: "8px"
} satisfies React.CSSProperties;

const swatchStyle = {
  minHeight: "92px",
  border: `1px solid ${colorScales.black.scale[200]}`,
  borderRadius: "4px",
  overflow: "hidden",
  background: "#ffffff"
} satisfies React.CSSProperties;

function getTextColor(hex: string) {
  const value = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((index) =>
    parseInt(value.slice(index, index + 2), 16)
  );
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  return luminance > 0.62 ? colorScales.black.scale[1000] : "#ffffff";
}

function ColorScaleTable() {
  return (
    <main style={pageStyle}>
      {Object.entries(colorScales).map(([groupKey, group]) => (
        <section key={groupKey} style={groupStyle}>
          <h2 style={{ fontSize: "18px", lineHeight: 1.2, margin: 0 }}>
            {group.name}
          </h2>
          <div style={rowStyle}>
            {colorScaleSteps.map((step) => {
              const value = group.scale[step];
              const sourceName = group.figmaVariables[step];
              const textColor = getTextColor(value);

              return (
                <div key={step} style={swatchStyle}>
                  <div
                    style={{
                      display: "flex",
                      minHeight: "58px",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                      gap: "8px",
                      padding: "8px",
                      background: value,
                      color: textColor,
                      fontSize: "12px",
                      fontWeight: 650
                    }}
                  >
                    <span>{step}</span>
                    {sourceName ? <span>Figma</span> : null}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gap: "2px",
                      padding: "8px",
                      fontSize: "12px",
                      lineHeight: 1.2
                    }}
                  >
                    <code>{value}</code>
                    {sourceName ? <span>{sourceName}</span> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}

export const Scales: Story = {
  render: () => <ColorScaleTable />
};
