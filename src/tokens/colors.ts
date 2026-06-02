export const colorScaleSteps = [
  0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000
] as const;

export type ColorScaleStep = (typeof colorScaleSteps)[number];

export type ColorScale = Record<ColorScaleStep, string>;

export type ColorScaleGroup = {
  name: string;
  scale: ColorScale;
  figmaVariables: Partial<Record<ColorScaleStep, string>>;
};

export const colorScales = {
  pink: {
    name: "Pink",
    figmaVariables: {
      400: "Pink/Light",
      900: "Pink/Dark"
    },
    scale: {
      0: "#fcf6f5",
      100: "#f4e2df",
      200: "#edcec9",
      300: "#e5bab3",
      400: "#dda69d",
      500: "#c48b86",
      600: "#ac716e",
      700: "#935657",
      800: "#7b3c3f",
      900: "#622128",
      1000: "#41161a"
    }
  },
  green: {
    name: "Green",
    figmaVariables: {
      400: "Green/Light",
      900: "Green/Dark"
    },
    scale: {
      0: "#f6f7f6",
      100: "#e1e6e2",
      200: "#cdd5cd",
      300: "#b8c3b9",
      400: "#a3b2a4",
      500: "#89998c",
      600: "#6f8174",
      700: "#56685b",
      800: "#3c5043",
      900: "#22372b",
      1000: "#16241c"
    }
  },
  blue: {
    name: "Blue",
    figmaVariables: {
      500: "Blue/Light",
      900: "Blue/Dark"
    },
    scale: {
      0: "#f1f3f7",
      100: "#d7dee8",
      200: "#bdc9d9",
      300: "#a4b3ca",
      400: "#8a9ebb",
      500: "#7089ac",
      600: "#5c7192",
      700: "#485a78",
      800: "#34425e",
      900: "#202a44",
      1000: "#151c2d"
    }
  },
  petrol: {
    name: "Petrol",
    figmaVariables: {
      200: "Petrol/Light",
      500: "Petrol/Dark"
    },
    scale: {
      0: "#fafbfc",
      100: "#e4eaf1",
      200: "#ced9e5",
      300: "#acbfcb",
      400: "#89a6b0",
      500: "#678c96",
      600: "#60828c",
      700: "#597982",
      800: "#526f77",
      900: "#4b666d",
      1000: "#445c63"
    }
  },
  brown: {
    name: "Brown",
    figmaVariables: {
      400: "Brown/400",
      800: "Brown/800"
    },
    scale: {
      0: "#fefcf9",
      100: "#fbf5ec",
      200: "#f7eee0",
      300: "#f4e6d3",
      400: "#f0dfc6",
      500: "#debf95",
      600: "#cc9f64",
      700: "#ba7f33",
      800: "#a85f02",
      900: "#8c4f02",
      1000: "#6f3f01"
    }
  },
  greige: {
    name: "Greige",
    figmaVariables: {
      200: "Greige/Light",
      500: "Greige/Dark"
    },
    scale: {
      0: "#fcfdfb",
      100: "#eef2ea",
      200: "#e0e7d9",
      300: "#c3c8c0",
      400: "#a5aaa6",
      500: "#888b8d",
      600: "#7f8283",
      700: "#76787a",
      800: "#6c6f70",
      900: "#636567",
      1000: "#5a5c5d"
    }
  },
  black: {
    name: "Black",
    figmaVariables: {
      1000: "Black/1000"
    },
    scale: {
      0: "#ffffff",
      100: "#e8e8e8",
      200: "#d0d0d0",
      300: "#b9b9b9",
      400: "#a1a1a1",
      500: "#8a8a8a",
      600: "#727272",
      700: "#5b5b5b",
      800: "#434343",
      900: "#2c2c2c",
      1000: "#141414"
    }
  }
} as const satisfies Record<string, ColorScaleGroup>;

export const semanticColors = {
  surface: {
    secondary: "#ffffff"
  }
} as const;
