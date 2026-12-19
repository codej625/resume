import { Box, Container, Typography, Stack, Link, Paper } from "@mui/material";
import identificationPicture from "@/assets/img/identification_picture.jpg";
import { fontWeight as weight } from "@/assets/css/font";
import {
  aiJudgmentProcess,
  awards,
  collaborationProcess,
  educations,
  introductionParagraphs,
  militaryService,
  profile,
  sectionTitles,
  selfIntroduction,
} from "@/assets/js/data";

const sectionTitleSx = {
  mb: 3,
  fontWeight: weight.bold,
  pb: 2,
  borderBottom: "2px solid",
  borderColor: "primary.main",
} as const;

export default function ResumeMain() {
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

          {/* 오른쪽 컬럼 - 이력서 본문 */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {/* 간략 소개 */}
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
              <Typography variant="h5" component="h2" sx={sectionTitleSx}>
                {sectionTitles.introduction}
              </Typography>
              {introductionParagraphs.map((paragraph, index) => (
                <Typography
                  key={paragraph}
                  variant="body1"
                  sx={{ lineHeight: 1.8, mt: index === 0 ? 0 : 2 }}
                >
                  {paragraph}
                </Typography>
              ))}
            </Paper>

            {/* 자기소개서 */}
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
              <Typography variant="h5" component="h2" sx={sectionTitleSx}>
                {sectionTitles.selfIntroduction}
              </Typography>
              <Typography
                variant="h6"
                component="h3"
                sx={{
                  mb: 1,
                  fontWeight: weight.medium,
                  wordBreak: "keep-all",
                }}
              >
                {selfIntroduction.headline}
              </Typography>
              {selfIntroduction.paragraphs.map((paragraph, index) => (
                <Typography
                  key={paragraph}
                  variant="body1"
                  sx={{
                    lineHeight: 1.8,
                    mt: index === 0 ? 0 : 2,
                    wordBreak: "keep-all",
                  }}
                >
                  {paragraph}
                </Typography>
              ))}

              {/* AI 활용 및 판단 기준 */}
              <Box
                sx={{
                  mt: 3,
                  pt: 3,
                  borderTop: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    mb: 1,
                    fontWeight: weight.medium,
                    wordBreak: "keep-all",
                  }}
                >
                  {sectionTitles.aiJudgment}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ lineHeight: 1.8, wordBreak: "keep-all" }}
                >
                  {aiJudgmentProcess.context}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ lineHeight: 1.8, mt: 2, wordBreak: "keep-all" }}
                >
                  {aiJudgmentProcess.summary}
                </Typography>
                <Stack spacing={0.5} sx={{ mt: 1, pl: 1 }}>
                  {aiJudgmentProcess.principles.map((principle) => (
                    <Typography
                      key={principle}
                      variant="body1"
                      sx={{
                        lineHeight: 1.8,
                        wordBreak: "keep-all",
                      }}
                    >
                      - {principle}
                    </Typography>
                  ))}
                </Stack>
                <Typography
                  variant="body1"
                  sx={{ lineHeight: 1.8, mt: 2, wordBreak: "keep-all" }}
                >
                  {aiJudgmentProcess.closing}
                </Typography>
              </Box>

              {/* 협업 및 소통 방식 */}
              <Box
                sx={{
                  mt: 3,
                  pt: 3,
                  borderTop: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    mb: 1,
                    fontWeight: weight.medium,
                    wordBreak: "keep-all",
                  }}
                >
                  {sectionTitles.collaboration}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ lineHeight: 1.8, wordBreak: "keep-all" }}
                >
                  {collaborationProcess.summary}
                </Typography>
                <Stack spacing={0.5} sx={{ mt: 1, pl: 1 }}>
                  {collaborationProcess.steps.map((step) => (
                    <Typography
                      key={step}
                      variant="body1"
                      sx={{
                        lineHeight: 1.8,
                        wordBreak: "keep-all",
                      }}
                    >
                      - {step}
                    </Typography>
                  ))}
                </Stack>
                <Typography
                  variant="body1"
                  sx={{ lineHeight: 1.8, mt: 2, wordBreak: "keep-all" }}
                >
                  {collaborationProcess.principlesIntro}
                </Typography>
                <Stack spacing={0.5} sx={{ mt: 1, pl: 1 }}>
                  {collaborationProcess.principles.map((principle, index) => (
                    <Typography
                      key={principle}
                      variant="body1"
                      sx={{
                        lineHeight: 1.8,
                        wordBreak: "keep-all",
                      }}
                    >
                      {index + 1}. {principle}
                    </Typography>
                  ))}
                </Stack>
                <Typography
                  variant="body1"
                  sx={{ lineHeight: 1.8, mt: 2, wordBreak: "keep-all" }}
                >
                  {collaborationProcess.closing}
                </Typography>
              </Box>
            </Paper>

            {/* 수상 경력 / 자격 */}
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
              <Typography variant="h5" component="h2" sx={sectionTitleSx}>
                {sectionTitles.awards}
              </Typography>
              <Stack spacing={0}>
                {awards.map((award, index) => (
                  <Box
                    key={award.title}
                    sx={{
                      ...(index < awards.length - 1 && {
                        pb: 3,
                        mb: 3,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                      }),
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        mb: 1,
                        fontWeight: weight.medium,
                        wordBreak: "keep-all",
                      }}
                    >
                      {award.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "text.secondary",
                        lineHeight: 1.8,
                        wordBreak: "keep-all",
                      }}
                    >
                      {award.details.map((detail, detailIndex) => (
                        <span key={detail}>
                          {detailIndex > 0 && <br />}
                          {detail}
                        </span>
                      ))}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>

            {/* 학력 */}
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
              <Typography variant="h5" component="h2" sx={sectionTitleSx}>
                {sectionTitles.education}
              </Typography>
              <Stack spacing={0}>
                {educations.map((item, index) => (
                  <Box
                    key={item.school}
                    sx={{
                      ...(index < educations.length - 1 && {
                        pb: 3,
                        mb: 3,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                      }),
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        mb: 1,
                        fontWeight: weight.medium,
                        wordBreak: "keep-all",
                      }}
                    >
                      {item.school}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "text.secondary",
                        lineHeight: 1.8,
                        wordBreak: "keep-all",
                      }}
                    >
                      {item.detail}
                    </Typography>
                    {/* {item.period && (
                      <Typography
                        variant="body1"
                        sx={{ color: "text.secondary" }}
                      >
                        {item.period}
                      </Typography>
                    )} */}
                  </Box>
                ))}
              </Stack>
            </Paper>

            {/* 병역 사항 */}
            <Paper
              id="military"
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
              <Typography variant="h5" component="h2" sx={sectionTitleSx}>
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
          </Box>
        </Stack>
      </Container>
    </main>
  );
}
