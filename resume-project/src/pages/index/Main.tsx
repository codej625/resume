import { Box, Container, Typography, Stack, Link, Paper } from "@mui/material";
import identificationPicture from "@/assets/img/identification_picture.jpg";
import Career, {
  Advisory,
  Projects,
  ServiceLaunch,
} from "@/pages/index/Career";
import { fontWeight as weight } from "@/assets/css/font";

export default function Main() {
  return (
    <main>
      <Container
        maxWidth="lg"
        sx={{
          p: { xs: 2, md: 4 },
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
                alt="identification picture"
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
                      mb: 1,
                      fontWeight: weight.bold,
                      textAlign: "center",
                      "@media print": {
                        mb: 0.5,
                        textAlign: "left",
                      },
                    }}
                  >
                    이 진 우
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "text.secondary",
                      textAlign: "center",
                      mb: 3,
                      fontWeight: weight.medium,
                      "@media print": {
                        mb: 0,
                        textAlign: "left",
                      },
                    }}
                  >
                    Full Stack Builder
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
                  <Box>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "text.secondary",
                        display: "block",
                        mb: 0.5,
                        fontWeight: weight.medium,
                      }}
                    >
                      연락처
                    </Typography>
                    <Link
                      href="tel:01022695901"
                      variant="body1"
                      sx={{
                        color: "text.primary",
                        fontWeight: weight.regular,
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                      }}
                    >
                      010-2269-5901
                    </Link>
                  </Box>
                  <Box>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "text.secondary",
                        display: "block",
                        mb: 0.5,
                        fontWeight: weight.medium,
                      }}
                    >
                      이메일
                    </Typography>
                    <Link
                      href="mailto:dkwksla@naver.com"
                      variant="body1"
                      sx={{
                        color: "text.primary",
                        fontWeight: weight.regular,
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                      }}
                    >
                      dkwksla@naver.com
                    </Link>
                  </Box>
                  <Box>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "text.secondary",
                        display: "block",
                        mb: 0.5,
                        fontWeight: weight.medium,
                      }}
                    >
                      주소
                    </Typography>
                    <Typography variant="body1">
                      경기도 군포시 금정동
                    </Typography>
                  </Box>
                  <Box>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "text.secondary",
                        display: "block",
                        mb: 0.5,
                        fontWeight: weight.medium,
                      }}
                    >
                      생년월일
                    </Typography>
                    <Typography variant="body1">1991.06.25</Typography>
                  </Box>
                  <Box sx={{ "@media print": { gridColumn: "span 2" } }}>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "text.secondary",
                        display: "block",
                        mb: 0.5,
                        fontWeight: weight.medium,
                      }}
                    >
                      GitHub
                    </Typography>
                    <Link
                      href="https://github.com/codej625"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="body1"
                      sx={{
                        color: "text.primary",
                        fontWeight: weight.regular,
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                      }}
                    >
                      https://github.com/codej625
                    </Link>
                  </Box>
                </Stack>
              </Box>
            </Paper>
          </Box>

          {/* 오른쪽 컬럼 - 본문 내용 */}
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
                간략 소개
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                기획부터 퍼블리싱, 개발, 배포까지 전 과정을 아우르는 8년차
                풀스택 빌더 이진우입니다.
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.8, mt: "1.8em" }}>
                현재 쿤텍에 재직 중이며, MD 업무 플랫폼 RAD. 서비스를 런칭해
                운영하고 있습니다.
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.8, mt: "1.8em" }}>
                이커머스, SI/SM, CRM, ERP, 공급망 보안, 키오스크 등 다양한
                도메인 경험을 바탕으로 복잡한 비즈니스 요구사항을 정확히
                조율하고 문제를 해결합니다.
              </Typography>
            </Paper>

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
                보유 기술
              </Typography>
              <Stack
                spacing={2.5}
                sx={{
                  "@media print": {
                    display: "block",
                    "& > :not(style) ~ :not(style)": { mt: 0 },
                  },
                }}
              >
                {[
                  {
                    title: "Language",
                    lines: [
                      "Java / JavaScript / TypeScript",
                      "Python / PHP (Legacy version 5.x)",
                    ],
                  },
                  {
                    title: "Framework / Library",
                    lines: [
                      "Back-end",
                      "- Spring Boot / NestJS / FastAPI",
                      "Front-end",
                      "- React / Next.js / jQuery",
                    ],
                  },
                  {
                    title: "Tool",
                    lines: [
                      "Git / Postman / Apache JMeter / DBeaver",
                      "Cursor / IntelliJ / VS Code",
                    ],
                  },
                  {
                    title: "Web Publishing",
                    lines: [
                      "HTML5 / CSS3 / JSP (Java Server Pages)",
                      "Thymeleaf (Java Template Engine)",
                    ],
                  },
                  {
                    title: "OS",
                    lines: ["macOS / Linux (Ubuntu) / Windows"],
                  },
                  {
                    title: "Database",
                    lines: ["Oracle / MySQL / PostgreSQL / AWS RDS"],
                  },
                  {
                    title: "Cloud / DevOps",
                    lines: [
                      "AWS / Cloudflare / Nginx / Apache Tomcat",
                      "Hyper-V (VM) / Kubernetes / Docker / Jenkins",
                    ],
                  },
                  {
                    title: "ETC",
                    lines: ["SEO / GEO / i18n / Harness Engineering"],
                  },
                ].map((group) => (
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
                        mb: 0.5,
                        color: "text.primary",
                        fontWeight: weight.medium,
                      }}
                    >
                      {group.title}
                    </Typography>
                    <Box sx={{ pl: 2 }}>
                      {group.lines.map((line) => {
                        const isGroupLabel =
                          line === "Back-end" || line === "Front-end";
                        return (
                          <Typography
                            key={line}
                            variant="body1"
                            sx={{
                              lineHeight: 1.7,
                              ...(isGroupLabel && {
                                color: "text.secondary",
                                fontWeight: weight.medium,
                              }),
                            }}
                          >
                            {line}
                          </Typography>
                        );
                      })}
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Paper>

            <Projects />

            {/* 수상 경력 */}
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
                수상 경력
              </Typography>
              <Stack spacing={1.5}>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ mb: 0.5, fontWeight: weight.medium }}
                  >
                    애드테크 은상
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ mb: 0.5, color: "text.secondary" }}
                  >
                    AI기술을 활용한 디지털마케팅플랫폼, KeyDig (2022)
                    <br />
                    (사)한국디지털광고협회
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            <Advisory />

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
                학력
              </Typography>
              <Stack spacing={3}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: weight.medium }}>
                    서울디지털대학교
                  </Typography>
                  <Typography variant="body1" sx={{ color: "text.secondary" }}>
                    컴퓨터공학전공 / 학점 3.19 / 졸업
                  </Typography>
                  {/* 
                    <Typography variant="body1" sx={{ fontWeight: weight.medium }}>
                      2022.03 ~ 2024.02 졸업
                    </Typography> 
                  */}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: weight.medium }}>
                    소사고등학교
                  </Typography>
                  <Typography variant="body1" sx={{ color: "text.secondary" }}>
                    인문 계열 / 졸업
                  </Typography>
                  {/* 
                    <Typography variant="body1" sx={{ fontWeight: weight.medium }}>
                      2007.03 ~ 2010.02 졸업
                    </Typography> 
                  */}
                </Box>
              </Stack>
            </Paper>

            {/* 병역 사항 */}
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
                병역 사항
              </Typography>
              <Stack direction="row" flexWrap="wrap" sx={{ gap: 2 }}>
                <Box
                  sx={{
                    flex: {
                      xs: "1 1 100%",
                      sm: "1 1 calc(50% - 8px)",
                      md: "1 1 calc(25% - 12px)",
                    },
                    "@media print": { flex: "1 1 calc(25% - 12px)" },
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
                    병역구분
                  </Typography>
                  <Typography variant="body1">필</Typography>
                </Box>
                <Box
                  sx={{
                    flex: {
                      xs: "1 1 100%",
                      sm: "1 1 calc(50% - 8px)",
                      md: "1 1 calc(25% - 12px)",
                    },
                    "@media print": { flex: "1 1 calc(25% - 12px)" },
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
                    최종계급
                  </Typography>
                  <Typography variant="body1">병장</Typography>
                </Box>
                <Box
                  sx={{
                    flex: {
                      xs: "1 1 100%",
                      sm: "1 1 calc(50% - 8px)",
                      md: "1 1 auto",
                    },
                    minWidth: "max-content",
                    "@media print": { flex: "1 1 auto" },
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
                    복무기간
                  </Typography>
                  <Typography variant="body1" sx={{ whiteSpace: "nowrap" }}>
                    2012.12.06 ~ 2014.09.05
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Box>
        </Stack>
      </Container>
    </main>
  );
}
