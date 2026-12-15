import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { Box, Chip, Link, Paper, Stack, Typography } from "@mui/material";
import {
  advisories,
  careers,
  projects,
  sectionTitles,
  serviceLaunches,
  totalTenure,
  type Project,
  type ProjectLink,
} from "@/assets/js/data";
import { fontWeight as weight } from "@/assets/css/font";

const companyChipSx = {
  bgcolor: "grey.200",
  color: "text.primary",
  fontWeight: weight.medium,
} as const;

const printBlockSx = {
  "@media print": {
    display: "block",
    "& > :not(style) ~ :not(style)": { mt: 0 },
  },
} as const;

// 인쇄 시 영역 중간에서 잘려도 다음 장으로 이어진다
const printAreaSx = {
  "@media print": {
    display: "block",
    height: "auto",
    flexGrow: 0,
    alignSelf: "flex-start",
    breakInside: "auto",
    pageBreakInside: "auto",
  },
} as const;

function formatPeriod(period: string) {
  const [start, end] = period.split(" ~ ");
  if (start && end === start) return start;
  return period;
}

const sectionTitleSx = {
  mb: 3,
  fontWeight: weight.bold,
  pb: 2,
  borderBottom: "2px solid",
  borderColor: "primary.main",
} as const;

const projectTitleSx = {
  color: "text.primary",
  fontWeight: weight.medium,
  lineHeight: 1.4,
  whiteSpace: "pre-line",
} as const;

const externalLinkIconSx = {
  width: "0.8em",
  height: "0.8em",
  display: "inline-block",
  verticalAlign: "-0.1em",
  ml: "0.28em",
  color: "text.secondary",
  flexShrink: 0,
} as const;

function titleWithLinks(title: string, links: ProjectLink[]) {
  const nodes: Array<string | ProjectLink> = [];
  let rest = title;

  while (rest.length > 0) {
    let earliest = -1;
    let match: ProjectLink | null = null;

    for (const link of links) {
      const index = rest.indexOf(link.label);
      if (index !== -1 && (earliest === -1 || index < earliest)) {
        earliest = index;
        match = link;
      }
    }

    if (earliest === -1 || !match) {
      nodes.push(rest);
      break;
    }

    if (earliest > 0) nodes.push(rest.slice(0, earliest));
    nodes.push(match);
    rest = rest.slice(earliest + match.label.length);
  }

  return nodes;
}

function ProjectBlock({
  project,
  isLast,
}: {
  project: Project;
  isLast: boolean;
}) {
  return (
    <Box
      sx={{
        ...printAreaSx,
        ...(!isLast && {
          pb: 3,
          mb: 3,
          borderBottom: "1px solid",
          borderColor: "divider",
        }),
      }}
    >
      <Box sx={{ mb: 2 }}>
        <Box sx={{ mt: 0.5, mb: 1 }}>
          <Chip label={project.company} sx={companyChipSx} />
        </Box>
        {project.links?.length === 1 ? (
          <Link
            href={project.links[0].url}
            target="_blank"
            rel="noopener noreferrer"
            variant="h6"
            sx={{
              display: "block",
              ...projectTitleSx,
              textDecoration: "none",
              "&:hover": { textDecoration: "underline" },
              "&:hover .external-link-icon": { color: "primary.main" },
            }}
          >
            {project.title}
            <Box
              component={ArrowTopRightOnSquareIcon}
              className="external-link-icon"
              aria-hidden="true"
              sx={externalLinkIconSx}
            />
          </Link>
        ) : (
          <Typography variant="h6" sx={projectTitleSx}>
            {project.links && project.links.length > 1
              ? titleWithLinks(project.title, project.links).map((part) =>
                  typeof part === "string" ? (
                    part
                  ) : (
                    <Link
                      key={part.url}
                      href={part.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: "inherit",
                        fontWeight: "inherit",
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                        "&:hover .external-link-icon": {
                          color: "primary.main",
                        },
                      }}
                    >
                      {part.label}
                      <Box
                        component={ArrowTopRightOnSquareIcon}
                        className="external-link-icon"
                        aria-hidden="true"
                        sx={{ ...externalLinkIconSx, ml: "0.18em" }}
                      />
                    </Link>
                  )
                )
              : project.title}
          </Typography>
        )}
        {project.summary && (
          <Typography
            variant="body1"
            sx={{
              display: "block",
              mt: 1,
              color: "text.secondary",
              lineHeight: 1.8,
              fontWeight: weight.regular,
              wordBreak: "keep-all",
              overflowWrap: "anywhere",
            }}
          >
            {project.summary}
          </Typography>
        )}
      </Box>
      <Stack spacing={2} sx={{ pl: 2, ...printBlockSx }}>
        {project.tasks.map((task, index) => (
          <Box key={task.title}>
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.8,
                fontWeight: weight.medium,
                wordBreak: "keep-all",
              }}
            >
              {index + 1}. {task.title}
            </Typography>
            {task.bullets.length > 0 && (
              <Stack spacing={0.5} sx={{ mt: 0.5, pl: 2, ...printBlockSx }}>
                {task.bullets.map((bullet, bulletIndex) => {
                  const text =
                    typeof bullet === "string" ? bullet : bullet.text;
                  const children =
                    typeof bullet === "string" ? [] : (bullet.children ?? []);
                  return (
                    <Box key={text}>
                      <Typography
                        variant="body1"
                        sx={{
                          color: "text.secondary",
                          lineHeight: 1.8,
                          wordBreak: "keep-all",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {bulletIndex + 1}) {text}
                      </Typography>
                      {children.length > 0 && (
                        <Stack
                          spacing={0.5}
                          sx={{ mt: 0.5, pl: 2, ...printBlockSx }}
                        >
                          {children.map((child) => (
                            <Typography
                              key={child}
                              variant="body1"
                              sx={{
                                color: "text.secondary",
                                lineHeight: 1.8,
                                wordBreak: "keep-all",
                                overflowWrap: "anywhere",
                              }}
                            >
                              - {child}
                            </Typography>
                          ))}
                        </Stack>
                      )}
                    </Box>
                  );
                })}
              </Stack>
            )}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

export function Advisory() {
  return (
    <Paper
      id="advisory"
      elevation={2}
      sx={{
        p: 4,
        mt: { xs: 0 },
        mb: { xs: 2, md: 4 },
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="h5" component="h2" sx={sectionTitleSx}>
        {sectionTitles.advisory}
      </Typography>
      <Stack spacing={0} sx={printBlockSx}>
        {advisories.map((item, index) => (
          <Box
            key={item.organization}
            sx={{
              ...printAreaSx,
              ...(index < advisories.length - 1 && {
                pb: 3,
                mb: 3,
                borderBottom: "1px solid",
                borderColor: "divider",
              }),
            }}
          >
            <Typography
              variant="h6"
              sx={{ mb: 1, fontWeight: weight.medium, wordBreak: "keep-all" }}
            >
              {item.organization}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                lineHeight: 1.8,
                wordBreak: "keep-all",
              }}
            >
              {item.description} ({formatPeriod(item.period)})
            </Typography>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

export default function Career() {
  return (
    <Paper
      id="workExperience"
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
        sx={{ ...sectionTitleSx, mb: 2 }}
      >
        {sectionTitles.career}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: "text.secondary",
          mb: 3,
          lineHeight: 1.8,
          fontWeight: weight.regular,
        }}
      >
        {sectionTitles.totalTenure} {totalTenure}
      </Typography>
      <Stack spacing={0} sx={printBlockSx}>
        {careers.map((career, index) => (
          <Box
            key={career.company}
            sx={{
              ...printAreaSx,
              ...(index < careers.length - 1 && {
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
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                columnGap: 0.5,
                fontWeight: weight.medium,
                wordBreak: "keep-all",
              }}
            >
              {career.company} ({career.period})
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                display: "block",
                mt: 0.5,
                lineHeight: 1.8,
                fontWeight: weight.medium,
                wordBreak: "keep-all",
              }}
            >
              {career.domain} · {career.department} {career.position} ·{" "}
              {career.employmentType}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                display: "block",
                mt: 0.5,
                color: "text.secondary",
                lineHeight: 1.8,
                fontWeight: weight.regular,
                wordBreak: "keep-all",
                overflowWrap: "anywhere",
              }}
            >
              {career.summary}
            </Typography>
            <Stack spacing={0.5} sx={{ mt: 1, pl: 1, ...printBlockSx }}>
              {career.duties.map((duty) => (
                <Typography
                  variant="body1"
                  key={duty}
                  sx={{
                    lineHeight: 1.8,
                    fontWeight: weight.regular,
                    wordBreak: "keep-all",
                    overflowWrap: "anywhere",
                  }}
                >
                  - {duty}
                </Typography>
              ))}
            </Stack>
            {career.resignationReason && (
              <Box sx={{ mt: 2 }}>
                <Typography
                  variant="body1"
                  sx={{
                    color: "text.secondary",
                    lineHeight: 1.8,
                    fontWeight: weight.regular,
                  }}
                >
                  {sectionTitles.resignationReason}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.8,
                    fontWeight: weight.regular,
                    wordBreak: "keep-all",
                    overflowWrap: "anywhere",
                  }}
                >
                  {career.resignationReason}
                </Typography>
              </Box>
            )}
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

export function ServiceLaunch() {
  return (
    <Paper
      id="serviceLaunch"
      elevation={2}
      sx={{
        p: 4,
        mt: { xs: 0 },
        mb: { xs: 2, md: 4 },
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="h5" component="h2" sx={sectionTitleSx}>
        {sectionTitles.serviceLaunch}
      </Typography>
      <Stack spacing={3} sx={printBlockSx}>
        {serviceLaunches.map((item) => (
          <Box key={item.name} sx={printAreaSx}>
            <Typography
              variant="h6"
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                columnGap: 0.5,
                fontWeight: weight.medium,
                wordBreak: "keep-all",
              }}
            >
              {item.name} ({item.period})
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                display: "block",
                mt: 0.5,
                lineHeight: 1.8,
                fontWeight: weight.medium,
                wordBreak: "keep-all",
              }}
            >
              {item.domain} · {item.role}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                display: "block",
                mt: 0.5,
                color: "text.secondary",
                lineHeight: 1.8,
                fontWeight: weight.regular,
                wordBreak: "keep-all",
                overflowWrap: "anywhere",
              }}
            >
              {item.summary}
            </Typography>
            <Stack spacing={0.5} sx={{ mt: 1, pl: 1, ...printBlockSx }}>
              {item.duties.map((duty) => (
                <Typography
                  variant="body1"
                  key={duty}
                  sx={{
                    lineHeight: 1.8,
                    fontWeight: weight.regular,
                    wordBreak: "keep-all",
                    overflowWrap: "anywhere",
                  }}
                >
                  - {duty}
                </Typography>
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

export function Projects() {
  return (
    <Paper
      id="projects"
      elevation={2}
      sx={{
        p: 4,
        mt: { xs: 0 },
        mb: { xs: 2, md: 4 },
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="h5" component="h2" sx={sectionTitleSx}>
        {sectionTitles.projects}
      </Typography>
      <Stack spacing={0} sx={printBlockSx}>
        {projects.map((project, index) => (
          <ProjectBlock
            key={`${project.company}-${project.title}`}
            project={project}
            isLast={index === projects.length - 1}
          />
        ))}
      </Stack>
    </Paper>
  );
}
