import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#d6249f", // Instagram gradient pink/purple feel
            light: "#fd5949",
            dark: "#285AEB",
        },
        background: {
            default: "#fafafa",
            paper: "#ffffff",
        },
        text: {
            primary: "#262626",
            secondary: "#8e8e8e",
        },
    },
    typography: {
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        h5: {
            fontWeight: 700,
        },
        h6: {
            fontWeight: 600,
        },
        button: {
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 8,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: "8px",
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: "none",
                    },
                },
                contained: {
                    background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                    color: "white",
                    "&:hover": {
                        background: "linear-gradient(45deg, #e08423 0%, #d6582c 25%, #cc1733 50%, #bc1356 75%, #ac0878 100%)",
                    }
                }
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.1)",
                    border: "1px solid #dbdbdb",
                    borderRadius: "3px", // Instagram web style is quite square
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 1px 0px rgba(0, 0, 0, 0.1)",
                    backgroundColor: "#ffffff",
                    color: "#262626",
                },
            },
        },
    },
});

export default theme;
