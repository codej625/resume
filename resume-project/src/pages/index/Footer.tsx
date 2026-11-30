import { Box, Container, Stack, Typography } from "@mui/material";
import "@/assets/css/common.css";
import { footerCopyright } from "@/assets/js/data";

export default function Footer() {
  return (
    <footer className="footer">
      <Box sx={{ bgcolor: "primary.main", pt: 3, pb: 3, color: "white" }}>
        <Container maxWidth="lg">
          <Stack
            justifyContent="center"
            alignItems="center"
          >
            <Typography 
              variant="body1" 
              sx={{ color: "white", opacity: 0.8, textAlign: "center" }}
            >
              Copyright© {new Date().getFullYear()} {footerCopyright}
            </Typography>
          </Stack>
        </Container>
      </Box>
    </footer>
  );
}