import { AppBar, Toolbar, Typography, Container, Box } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import "@/assets/css/common.css";
import { headerTitle, resumeHeaderTitle } from "@/assets/js/data";
import { fontWeight as weight } from "@/assets/css/font";

const navItems = [
  { label: resumeHeaderTitle, to: "/resume" },
  { label: headerTitle, to: "/career" },
] as const;

function isCareerPath(pathname: string) {
  return pathname === "/" || pathname === "/career";
}

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "primary.main" }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Box component="nav" sx={{ display: "flex", gap: 2 }}>
              {navItems.map((item) => {
                const selected =
                  item.to === "/career" ? isCareerPath(pathname) : pathname === item.to;

                return (
                  <Typography
                    key={item.to}
                    component={RouterLink}
                    to={item.to}
                    variant="h6"
                    sx={{
                      color: "white",
                      textDecoration: "none",
                      fontWeight: selected ? weight.medium : weight.regular,
                    }}
                  >
                    {item.label}
                  </Typography>
                );
              })}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </header>
  );
}
