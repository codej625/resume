import { Box, Container, Typography, Stack, Link, Paper } from "@mui/material";
import identificationPicture from "@/assets/img/identification_picture.jpg";
import Career, {
  // Advisory,
  Projects,
  ServiceLaunch,
} from "@/pages/index/Career";
import { fontWeight as weight } from "@/assets/css/font";
import {
  // awards,
  // educations,
  // introductionParagraphs,
  // militaryService,
  profile,
  sectionTitles,
  skillGroups,
} from "@/assets/js/data";

export default function Main() {
  return (
    <main>
      <Container
        maxWidth="lg"
        sx={{
          pt: { xs: 2, md: 4 },
          px: { xs: 2, md: 4 },
          pb: 0,
          "@media print": {
            maxWidth: "100%",
            p: 0,
          },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 0, md: 4 }}
          sx={{
            "@media print": {
              display: "block",
              "& > :not(style) ~ :not(style)": {
                ml: 0,
                mt: 0,
              },
            },
          }}
        >
          {/* 왼쪽 컬럼 - 인적사항 & 사진 */}
          <Box
            sx={{
              width: { xs: "100%", md: "33.333%" },
              flexShrink: 0,
              "@media print": {
                width: "100%",
              },
            }}
          >
            <Paper
              elevation={2}
              sx={{
                p: 4,
                mt: { xs: 0 },
                mb: { xs: 2, md: 4 },
                bgcolor: "background.paper",
                position: "sticky",
                top: 32,
                "@media print": {
                  position: "static",
                  display: "flex",
                  flexDirection: "row-reverse",
                  alignItems: "center",
                  gap: 3.5,
                  p: 3,
                  mb: 2.5,
                  breakInside: "avoid",
                },
              }}
            >
              <Box
                component="img"
                src={identificationPicture}
                alt={profile.photoAlt}
                sx={{
                  width: "100%",
                  maxWidth: "200px",
                  height: "auto",
                  borderRadius: 2,
                  mb: 3,
                  display: "block",
                  mx: "auto",
                  "@media print": {
                    width: "128px",
                    maxWidth: "128px",
                    mb: 0,
                    mx: 0,
                    flexShrink: 0,
                  },
                }}
              />
              <Box sx={{ "@media print": { flex: 1, minWidth: 0 } }}>
                <Box
                  sx={{
                    mb: 3,
                    "@media print": {
                      mb: 2,
                      pb: 1.5,
                      borderBottom: "1px solid",
                      borderColor: "divider",
                    },
                  }}
                >
                  <Typography
                    variant="h4"
                    component="h1"
                    sx={{
                      mb: 0,
                      fontWeight: weight.bold,
                      textAlign: "center",
                      "@media print": {
                        mb: 0,
                        textAlign: "left",
                      },
                    }}
                  >
                    {profile.name}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      mb: 0,
                      color: "text.secondary",
                      textAlign: "center",
                      fontWeight: weight.medium,
                      letterSpacing: "0.08em",
                      "@media print": {
                        mb: 0,
                        textAlign: "left",
                      },
                    }}
                  >
                    {profile.englishName}
                  </Typography>
                </Box>

                <Stack
                  spacing={2}
                  sx={{
                    "@media print": {
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      columnGap: 2,
                      rowGap: 1.5,
                      "& > :not(style) ~ :not(style)": {
                        mt: 0,
                      },
                    },
                  }}
                >
                  {profile.fields.map((field) => (
                    <Box
                      key={field.label}
                      sx={
                        field.wideOnPrint
                          ? { "@media print": { gridColumn: "span 2" } }
                          : undefined
                      }
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          color: "text.secondary",
                          display: "block",
                          mb: 0.5,
                          fontWeight: weight.medium,
                        }}
                      >
                        {field.label}
                      </Typography>
                      {field.href ? (
                        <Link
                          href={field.href}
                          target={field.external ? "_blank" : undefined}
                          rel={
                            field.external ? "noopener noreferrer" : undefined
                          }
                          variant="body1"
                          sx={{
                            color: "text.primary",
                            fontWeight: weight.regular,
                            textDecoration: "none",
                            "&:hover": { textDecoration: "underline" },
                          }}
                        >
                          {field.value}
                        </Link>
                      ) : (
                        <Typography variant="body1">{field.value}</Typography>
                      )}
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Paper>
          </Box>

          {/* 오른쪽 컬럼 - 본문 내용 */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {/* 간략 소개
            <Paper
              elevation={2}
              sx={{
                p: 4,
                mt: { xs: 0 },
                mb: { xs: 2, md: 4 },
                bgcolor: "background.paper",
                "@media print": {
                  breakInside: "auto",
                  pageBreakInside: "auto",
                },
              }}
            >
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  mb: 3,
                  fontWeight: weight.bold,
                  pb: 2,
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                }}
              >
                {sectionTitles.introduction}
              </Typography>
              {introductionParagraphs.map((paragraph, index) => (
                <Typography
                  key={paragraph}
                  variant="body1"
                  sx={{ lineHeight: 1.8, mt: index === 0 ? 0 : "1.8em" }}
                >
                  {paragraph}
                </Typography>
              ))}
            </Paper>
            */}

            <Career />

            <ServiceLaunch />

            {/* Skills */}
            <Paper
              elevation={2}
              sx={{
                p: 4,
                mt: { xs: 0 },
                mb: { xs: 2, md: 4 },
                bgcolor: "background.paper",
              }}
            >
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  mb: 3,
                  fontWeight: weight.bold,
                  pb: 2,
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                }}
              >
                {sectionTitles.skills}
              </Typography>
              <Stack
                spacing={3}
                sx={{
                  "@media print": {
                    display: "block",
                    "& > :not(style) ~ :not(style)": { mt: 0 },
                  },
                }}
              >
                {skillGroups.map((group) => (
                  <Box
                    key={group.title}
                    sx={{
                      "@media print": {
                        breakInside: "auto",
                        pageBreakInside: "auto",
                        mb: 2,
                      },
                    }}
                  >
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{
                        mb: 1,
                        color: "text.primary",
                        fontWeight: weight.medium,
                        wordBreak: "keep-all",
                      }}
                    >
                      {group.title}
                    </Typography>
                    <Stack
                      spacing={0.5}
                      sx={{
                        pl: 1,
                        "@media print": {
                          display: "block",
                          "& > :not(style) ~ :not(style)": { mt: 0 },
                        },
                      }}
                    >
                      {group.lines.map((line) => (
                        <Typography
                          key={line.text}
                          variant="body1"
                          sx={{
                            lineHeight: 1.8,
                            wordBreak: "keep-all",
                            ...(line.emphasis && {
                              color: "text.secondary",
                              fontWeight: weight.medium,
                            }),
                          }}
                        >
                          {line.text}
                        </Typography>
                      ))}
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </Paper>

            <Projects />

            {/* 수상 경력 / 자격
            <Paper
              elevation={2}
              sx={{
                p: 4,
                mt: { xs: 0 },
                mb: { xs: 2, md: 4 },
                bgcolor: "background.paper",
                "@media print": {
                  breakInside: "auto",
                  pageBreakInside: "auto",
                },
              }}
            >
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  mb: 3,
                  fontWeight: weight.bold,
                  pb: 2,
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                }}
              >
                {sectionTitles.awards}
              </Typography>
              <Stack spacing={1.5}>
                {awards.map((award) => (
                  <Box key={award.title}>
                    <Typography
                      variant="h6"
                      sx={{ mb: 0.5, fontWeight: weight.medium }}
                    >
                      {award.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ mb: 0.5, color: "text.secondary" }}
                    >
                      {award.details.map((detail, index) => (
                        <span key={detail}>
                          {index > 0 && <br />}
                          {detail}
                        </span>
                      ))}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
            */}

            {/* 자문 / 컨설팅
            <Advisory />
            */}

            {/* 학력
            <Paper
              elevation={2}
              sx={{
                p: 4,
                mt: { xs: 0 },
                mb: { xs: 2, md: 4 },
                bgcolor: "background.paper",
                "@media print": {
                  breakInside: "auto",
                  pageBreakInside: "auto",
                },
              }}
            >
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  mb: 3,
                  fontWeight: weight.bold,
                  pb: 2,
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                }}
              >
                {sectionTitles.education}
              </Typography>
              <Stack spacing={3}>
                {educations.map((item) => (
                  <Box key={item.school}>
                    <Typography variant="h6" sx={{ fontWeight: weight.medium }}>
                      {item.school}
                    </Typography>
                    <Typography variant="body1" sx={{ color: "text.secondary" }}>
                      {item.detail}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
            */}

            {/* 병역 사항
            <Paper
              id="military"
              elevation={2}
              sx={{
                p: 4,
                mt: { xs: 0 },
                mb: 0,
                bgcolor: "background.paper",
                "@media print": {
                  breakInside: "auto",
                  pageBreakInside: "auto",
                },
              }}
            >
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  mb: 3,
                  fontWeight: weight.bold,
                  pb: 2,
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                }}
              >
                {sectionTitles.military}
              </Typography>
              <Stack direction="row" flexWrap="wrap" sx={{ gap: 2 }}>
                {militaryService.map((item, index) => {
                  const isPeriod = index === militaryService.length - 1;
                  return (
                    <Box
                      key={item.label}
                      sx={{
                        flex: {
                          xs: "1 1 100%",
                          sm: "1 1 calc(50% - 8px)",
                          md: isPeriod
                            ? "1 1 auto"
                            : "1 1 calc(25% - 12px)",
                        },
                        minWidth: isPeriod ? "max-content" : undefined,
                        "@media print": {
                          flex: isPeriod
                            ? "1 1 auto"
                            : "1 1 calc(25% - 12px)",
                        },
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          color: "text.secondary",
                          display: "block",
                          mb: 0.5,
                          fontWeight: weight.medium,
                        }}
                      >
                        {item.label}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ whiteSpace: isPeriod ? "nowrap" : undefined }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  );
                })}
              </Stack>
            </Paper>
            */}
          </Box>
        </Stack>
      </Container>
    </main>
  );
}
