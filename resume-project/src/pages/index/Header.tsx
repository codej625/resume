import { AppBar, Toolbar, Typography, Container } from "@mui/material";
import "@/assets/css/common.css";
import { headerTitle } from "@/assets/js/data";

export default function Header({ title = headerTitle }: { title?: string }) {
  return (
    <header>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "primary.main" }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, color: "white" }}
            >
              {title}
            </Typography>
          </Toolbar>
        </Container>
      </AppBar>
    </header>
  );
}
